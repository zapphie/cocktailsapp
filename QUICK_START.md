# 🚀 Mixology Master - Quick Start Guide

## 📦 What's Included

✅ **Frontend**: React + TypeScript + Tailwind CSS + iOS-like design  
✅ **Components**: Ingredient selector, cocktail cards, AI chat widget  
✅ **Algorithm**: 5-parameter ranking system with hangover safety  
✅ **Integration**: n8n webhook support for AI chat  
✅ **Deployment**: Docker + Docker Compose ready  
✅ **Documentation**: Full deployment and setup guides  

## 🎯 Key Features

### 1. Smart Ingredient Selector
- Autocomplete with 50+ common bar ingredients
- Add up to 10 ingredients
- Visual tags with remove functionality
- Keyboard navigation support

### 2. Advanced Ranking Algorithm
```
Popularity (25%)  - How well-known and loved
Taste Match (25%) - Ingredient compatibility
Difficulty (15%)  - Ease of preparation
Exotic Index (15%) - Rarity and uniqueness
Hangover Safety (20%) - Smart spirit mixing prevention
```

**Unique Feature**: The algorithm prevents mixing grain-based spirits (vodka, gin, whiskey) with agave-based (tequila) or sugarcane-based (rum) to minimize hangover risk.

### 3. Beautiful UI/UX
- Dark theme with glass morphism effects
- Smooth animations and transitions
- Responsive design for all devices
- iOS-inspired rounded corners and blur effects

### 4. AI Chat Integration
- Floating chat widget
- Sends user messages to n8n webhook
- Receives AI-generated cocktail recommendations
- Context-aware (includes selected ingredients)

## 🚀 Deployment Options

### Option 1: Docker Compose (Recommended)

```bash
# 1. Configure environment
cp .env.example .env
nano .env  # Set your N8N_WEBHOOK_URL

# 2. Deploy
docker-compose up -d

# 3. Access at http://your-vps-ip:3000
```

### Option 2: Manual VPS Setup

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for:
- Ubuntu 24.04 setup
- Nginx configuration
- SSL with Let's Encrypt
- Security hardening
- Monitoring and backups

## 🔧 n8n Integration

### Quick n8n Setup

1. **Create n8n workflow**:
```
Webhook → AI Agent → Respond to Webhook
```

2. **Webhook configuration**:
   - Path: `/chat`
   - Method: `POST`
   - Response: Use "Respond to Webhook" node

3. **AI Agent prompt**:
```
You are a professional bartender AI assistant. Help users find cocktails based on their preferences and available ingredients.

User message: {{$json.message}}
Available ingredients: {{$json.ingredients}}

Provide helpful, friendly advice about cocktails, recipes, and mixing techniques. Keep responses concise but informative.
```

4. **Update webhook URL** in `.env` file

## 🎨 Customization

### Adding New Cocktails

Edit `app/src/data/cocktails.json`:

```json
{
  "id": 21,
  "name": "Your Cocktail",
  "nameEn": "Your Cocktail EN",
  "description": "Description...",
  "ingredients": ["Vodka", "Lime juice", "Simple syrup"],
  "recipe": "Shake all ingredients with ice, strain into glass",
  "strength": "Крепкий",
  "glass": "Коктейльный бокал",
  "garnish": "Lime wheel",
  "difficulty": 2,
  "popularity": 70,
  "tasteProfile": "Кисло-сладкий",
  "exoticIndex": 3,
  "hangoverRisk": 6,
  "baseSpirit": "Водка (зерновая)"
}
```

### Adding New Ingredients

Edit `app/src/data/ingredients.json`:

```json
[
  "Your Ingredient 1",
  "Your Ingredient 2",
  "Your Ingredient 3"
]
```

### Modifying Ranking Algorithm

Edit `app/src/utils/ranking.ts`:

```typescript
// Adjust weight percentages
const preferences = {
  popularityWeight: 0.30,  // Increase popularity importance
  tasteWeight: 0.20,       // Decrease taste importance
  difficultyWeight: 0.20,  // Increase ease preference
  exoticWeight: 0.15,
  hangoverWeight: 0.15
};
```

## 🐛 Troubleshooting

### Common Issues

1. **Build fails**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **Docker container won't start**
   ```bash
   docker-compose logs mixology-master
   docker ps -a
   docker-compose down && docker-compose up -d
   ```

3. **AI Chat not working**
   - Check n8n webhook URL in `.env`
   - Verify n8n is accessible from browser
   - Check browser console for CORS errors

4. **Cocktails not showing**
   - Ensure at least one ingredient is selected
   - Check browser console for JSON parsing errors
   - Verify data files exist in `dist/data/`

### Environment Variables

```env
# Required
N8N_WEBHOOK_URL=https://your-n8n-domain.com/webhook/chat

# Optional
APP_NAME=Mixology Master
APP_VERSION=1.0.0
DOMAIN=mixology.yourdomain.com
ENABLE_SSL=true
EMAIL=admin@yourdomain.com
```

## 📁 Project Structure

```
mixology-master/
├── app/
│   ├── src/
│   │   ├── components/
│   │   │   ├── IngredientSelector.tsx   # Ingredient input with autocomplete
│   │   │   ├── CocktailCard.tsx         # Cocktail display card
│   │   │   └── AIChatWidget.tsx         # Floating AI chat
│   │   ├── data/
│   │   │   ├── cocktails.json           # 20 cocktail recipes
│   │   │   └── ingredients.json         # 50+ bar ingredients
│   │   ├── types/
│   │   │   └── index.ts                 # TypeScript interfaces
│   │   ├── utils/
│   │   │   └── ranking.ts               # 5-parameter ranking algorithm
│   │   ├── App.tsx                      # Main application
│   │   └── App.css                      # Custom styles
│   ├── Dockerfile                       # Container build
│   ├── nginx.conf                       # Web server config
│   └── env-processor.js                 # Environment injection
├── docker-compose.yml                   # Service orchestration
├── docker-compose.override.yml.example  # Local overrides
├── .env.example                         # Environment template
├── DEPLOYMENT_GUIDE.md                  # Detailed deployment
├── QUICK_START.md                       # This file
└── README.md                            # Project overview
```

## 🎯 Next Steps

1. **Deploy the application** using Docker Compose
2. **Set up n8n** for AI chat functionality
3. **Configure domain and SSL** for production
4. **Add your own cocktails** to the database
5. **Customize the ranking** to match your preferences

## 📞 Support

- Check [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions
- Review component source code for customization options
- Check Docker logs for deployment issues
- Ensure n8n webhook is accessible and properly configured

---

**Happy cocktail mixing!** 🍹✨
