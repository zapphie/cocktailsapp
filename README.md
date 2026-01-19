# 🍹 Mixology Master

AI-powered cocktail recommendation system with elegant iOS-like design.

## ✨ Features

- **Smart Ingredient Selection**: Add up to 10 ingredients with autocomplete
- **Advanced Ranking Algorithm**: 5-parameter scoring system
  - Popularity & Appeal
  - Taste Profile Matching
  - Preparation Complexity
  - Exotic & Uniqueness Factor
  - Hangover Safety Index (prevents mixing incompatible spirits)
- **Glass-morphism Design**: Beautiful iOS-inspired UI with blur effects
- **AI Chat Assistant**: Integrated with n8n webhooks for intelligent cocktail advice
- **Responsive Design**: Works perfectly on desktop and mobile
- **Docker Ready**: One-command deployment to your VPS

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Docker Deployment

```bash
# Configure environment
cp .env.example .env
nano .env  # Edit with your settings

# Deploy with Docker Compose
docker-compose up -d
```

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed VPS setup instructions.

## 🏗 Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   React App     │    │     n8n          │    │   OpenAI/GPT    │
│  (Frontend)     │───▶│   (Webhook)      │───▶│   (AI Agent)    │
│   Vite + TS     │    │   (Automation)   │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                        │
         ▼                       ▼                        ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Cocktail DB   │    │   Ranking        │    │   Chat          │
│   (JSON)        │    │   Algorithm      │    │   Responses     │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## 🎯 Ranking Algorithm

The system uses a sophisticated 5-dimensional ranking system:

### 1. **Popularity Score** (25% weight)
- Based on cocktail recognition and preference data
- Normalized from 0-100%

### 2. **Taste Profile** (25% weight)
- Ingredient matching percentage
- Combines exact matches and flavor profile compatibility

### 3. **Complexity Score** (15% weight)
- Inverse of preparation difficulty (1-5 scale)
- Easier cocktails score higher

### 4. **Exotic Index** (15% weight)
- Uniqueness and rarity factor (1-5 scale)
- Higher for rare ingredients and unique combinations

### 5. **Hangover Safety** (20% weight)
- **Smart Spirit Mixing Prevention**: Blocks mixing grain-based (vodka, gin, whiskey) with agave-based (tequila) or sugarcane-based (rum) spirits
- Risk assessment based on base spirit categories
- Promotes safer drinking practices

## 🎨 Design System

- **Colors**: Dark theme with amber/orange accents
- **Typography**: System fonts with proper hierarchy
- **Effects**: Backdrop blur, glass morphism, subtle gradients
- **Animations**: Smooth transitions, hover effects, loading states
- **Icons**: Lucide React icons

## 🔧 Configuration

### Environment Variables

```env
# Required: n8n webhook URL for AI chat
N8N_WEBHOOK_URL=https://your-n8n-domain.com/webhook/chat

# Optional: App customization
APP_NAME=Mixology Master
APP_VERSION=1.0.0

# Optional: Domain setup
DOMAIN=mixology.yourdomain.com
ENABLE_SSL=true
EMAIL=admin@yourdomain.com
```

### n8n Webhook Setup

1. Create n8n workflow with Webhook trigger
2. Set path to `/chat` and method to `POST`
3. Add AI Agent node (OpenAI/GPT integration)
4. Configure system prompt for bartender assistance
5. Connect to "Respond to Webhook" node
6. Use the webhook URL in your `.env` file

## 📱 Usage

### Finding Cocktails

1. **Add Ingredients**: Use the autocomplete selector to add up to 10 ingredients you have
2. **View Recommendations**: Cocktails are ranked by match percentage
3. **Explore Details**: Click any cocktail for full recipe and ranking breakdown
4. **Get AI Help**: Use the floating chat widget for personalized recommendations

### AI Chat Features

- Ask for cocktail recommendations
- Get recipe suggestions
- Learn about ingredients and techniques
- Receive personalized advice based on your inventory

## 🍸 Included Cocktails

The app includes 20 classic and modern cocktails:

- **Classics**: Margarita, Mojito, Negroni, Manhattan, Old Fashioned
- **Modern**: Espresso Martini, Aperol Spritz, Cosmopolitan
- **Tropical**: Piña Colada, Mai Tai, Blue Hawaiian
- **Shots**: B-52, various layered drinks

Each cocktail includes:
- Full ingredient list
- Step-by-step recipe
- Glass recommendation
- Garnish suggestions
- Difficulty level
- Popularity score
- Hangover risk assessment

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for components
- **Lucide React** for icons

### Backend & Integration
- **n8n** for webhook automation
- **Docker** for containerization
- **Nginx** for reverse proxy and SSL

### Deployment
- **Docker Compose** for orchestration
- **Ubuntu 24.04** VPS support
- **Let's Encrypt** for SSL
- **Watchtower** for auto-updates

## 🔄 API Integration

### Webhook Request Format

```json
{
  "message": "I want something refreshing with vodka",
  "ingredients": ["Vodka", "Lime", "Mint"],
  "timestamp": "2024-01-20T10:30:00Z"
}
```

### Expected Response Format

```json
{
  "response": "Try a Moscow Mule! It's refreshing and perfect with your ingredients...",
  "suggestions": ["Moscow Mule", "Vodka Mojito"]
}
```

## 🧪 Development

### Project Structure

```
mixology-master/
├── app/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── data/           # Cocktail & ingredient data
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Ranking algorithm
│   │   ├── App.tsx         # Main app component
│   │   └── App.css         # Custom styles
│   ├── Dockerfile          # Container build
│   ├── nginx.conf          # Nginx configuration
│   └── env-processor.js    # Environment injection
├── docker-compose.yml      # Service orchestration
├── .env                    # Environment variables
├── DEPLOYMENT_GUIDE.md     # Detailed deployment instructions
└── README.md               # This file
```

### Adding New Cocktails

Edit `app/src/data/cocktails.json` and add new entries following the existing structure:

```json
{
  "id": 21,
  "name": "Your Cocktail",
  "nameEn": "Your Cocktail EN",
  "description": "Description...",
  "ingredients": ["Ingredient 1", "Ingredient 2"],
  "recipe": "Preparation steps...",
  "strength": "Средний",
  "glass": "Recommended glass",
  "garnish": "Garnish suggestion",
  "difficulty": 2,
  "popularity": 75,
  "tasteProfile": "Taste description",
  "exoticIndex": 3,
  "hangoverRisk": 5,
  "baseSpirit": "Base spirit category"
}
```

### Customizing the Ranking Algorithm

Edit `app/src/utils/ranking.ts` to adjust:
- Weight percentages for each factor
- Base spirit categories
- Hangover risk calculations
- Ingredient matching logic

## 🐛 Troubleshooting

### Common Issues

1. **AI Chat not working**
   - Check n8n webhook URL in `.env`
   - Verify n8n is accessible from the app
   - Check browser console for errors

2. **Cocktails not showing**
   - Ensure ingredients are added
   - Check console for JSON parsing errors
   - Verify data files are present

3. **Docker build fails**
   - Check Node.js version compatibility
   - Clear Docker cache: `docker system prune -a`
   - Verify all files are present

4. **SSL certificate issues**
   - Ensure domain points to VPS IP
   - Check firewall allows ports 80/443
   - Verify email in `.env` is valid

## 📄 License

This project is open source. Feel free to modify and distribute.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit:
- Bug reports
- Feature requests
- Cocktail data additions
- UI/UX improvements
- Documentation updates

## 📞 Support

For issues and questions:
1. Check the [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
2. Review troubleshooting section
3. Check Docker and container logs
4. Ensure n8n integration is properly configured

---

**Cheers to perfect cocktails!** 🍹✨
