import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import type { ChatMessage } from '@/types';

// Configuration - gets URL from environment or window.ENV
const getWebhookUrl = () => {
  // In development, use env variable
  if (import.meta.env.VITE_N8N_WEBHOOK_URL) {
    return import.meta.env.VITE_N8N_WEBHOOK_URL;
  }
  // In production, use injected ENV
  if (typeof window !== 'undefined' && (window as any).ENV?.VITE_N8N_WEBHOOK_URL) {
    return (window as any).ENV.VITE_N8N_WEBHOOK_URL;
  }
  // Fallback
  return 'https://your-n8n-domain.com/webhook/chat';
};

interface AIChatWidgetProps {
  selectedIngredients: string[];
}

export function AIChatWidget({ selectedIngredients }: AIChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Привет! Я ваш AI-бармен. Расскажите, что вы хотите выпить, и я помогу с выбором!',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Prepare context with selected ingredients
      const context = {
        message: inputValue,
        ingredients: selectedIngredients,
        timestamp: new Date().toISOString()
      };

      // Send to n8n webhook
      const webhookUrl = getWebhookUrl();
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(context)
      });

      let assistantResponse: string;

      if (response.ok) {
        const data = await response.json();
        // n8n can return response in different formats
        assistantResponse = data.response || data.message || data.text || 
          'Извините, не смог обработать ответ от сервера.';
      } else {
        // Fallback for when n8n is not configured
        assistantResponse = generateFallbackResponse(inputValue, selectedIngredients);
      }

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: assistantResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Fallback response
      const fallbackMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateFallbackResponse(inputValue, selectedIngredients),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const generateFallbackResponse = (message: string, ingredients: string[]): string => {
    const lowerMessage = message.toLowerCase();
    
    // Simple intent detection
    if (lowerMessage.includes('привет') || lowerMessage.includes('здравствуй')) {
      return `Привет! ${ingredients.length > 0 
        ? `Я вижу, у вас есть ${ingredients.join(', ')}. Что бы вы хотели приготовить?`
        : 'Добавьте ингредиенты, и я помогу подобрать коктейль!'}`;
    }
    
    if (lowerMessage.includes('рецепт') || lowerMessage.includes('как приготовить')) {
      return 'Я могу подсказать рецепты коктейлей! Выберите коктейль из списка, и я покажу детальную инструкцию приготовления.';
    }
    
    if (lowerMessage.includes('совет') || lowerMessage.includes('посоветуй')) {
      return ingredients.length > 0
        ? `С вашими ингредиентами (${ingredients.join(', ')}) я бы посоветовал попробовать классические коктейли. Посмотрите список выше!`
        : 'Для персональных рекомендаций добавьте ингредиенты, которые у вас есть.';
    }
    
    if (lowerMessage.includes('спасибо') || lowerMessage.includes('благодарю')) {
      return 'Пожалуйста! Рад помочь. Если нужно больше рекомендаций - обращайтесь!';
    }
    
    return 'Я ваш AI-бармен! Я могу помочь подобрать коктейли по вашим ингредиентам, дать советы по приготовлению и рассказать о различных напитках. Что вас интересует?';
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat toggle button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 shadow-2xl transition-all duration-300 ${
          isOpen
            ? 'bg-red-500 hover:bg-red-600 rotate-180'
            : 'bg-amber-500 hover:bg-amber-600 hover:scale-110'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Sparkles className="w-6 h-6 text-black" />
        )}
      </Button>

      {/* Chat window */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-96 h-[500px] transition-all duration-300 ${
          isOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <Card className="h-full bg-black/95 backdrop-blur-2xl border-white/10 shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                <Bot className="w-4 h-4 text-black" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">AI Бармен</h3>
                <p className="text-xs text-white/50">
                  {isLoading ? 'Печатает...' : 'Онлайн'}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white/50 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.role === 'user'
                      ? 'bg-blue-500'
                      : 'bg-amber-500'
                  }`}
                >
                  {message.role === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-black" />
                  )}
                </div>
                <div
                  className={`max-w-[280px] px-4 py-2 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-blue-500/20 text-white'
                      : 'bg-white/10 text-white/90'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>
                  <p className="text-[10px] text-white/40 mt-1">
                    {message.timestamp.toLocaleTimeString('ru-RU', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-black" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/10">
                  <Loader2 className="w-5 h-5 text-white/50 animate-spin" />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Напишите сообщение..."
                disabled={isLoading}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-amber-500/50 flex-1"
              />
              <Button
                onClick={sendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-amber-500 hover:bg-amber-600 text-black px-3"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
            <p className="text-[10px] text-white/30 mt-2">
              Нажмите Enter для отправки. Shift+Enter для новой строки.
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}
