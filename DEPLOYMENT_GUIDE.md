# 🚀 Deployment Guide - Mixology Master

## 📋 Overview

This guide will help you deploy Mixology Master on your VPS with Ubuntu 24.04 using Docker and Nginx.

## 🛠 Prerequisites

- VPS with Ubuntu 24.04
- Docker and Docker Compose installed
- Domain name (optional, for SSL)
- Basic knowledge of Linux commands

## 📦 Installation Steps

### 1. Install Docker and Docker Compose

```bash
# Update package index
sudo apt update

# Install required packages
sudo apt install -y \
  apt-transport-https \
  ca-certificates \
  curl \
  gnupg \
  lsb-release

# Add Docker's official GPG key
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# Set up stable repository
echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Install Docker Engine
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Add your user to docker group
sudo usermod -aG docker $USER
newgrp docker
```

### 2. Clone and Setup the Application

```bash
# Clone the repository (or upload your files)
git clone <your-repo-url> mixology-master
cd mixology-master

# Copy and configure environment variables
cp .env.example .env
nano .env
```

Edit `.env` file:

```env
# Required: Replace with your n8n webhook URL
N8N_WEBHOOK_URL=https://your-n8n-domain.com/webhook/chat

# Optional: Change app name and version
APP_NAME=Mixology Master
APP_VERSION=1.0.0

# For domain setup (see SSL section below)
DOMAIN=mixology.yourdomain.com
ENABLE_SSL=true
EMAIL=admin@yourdomain.com
```

### 3. Build and Start the Application

```bash
# Build and start the containers
docker-compose up -d --build

# Check if everything is running
docker-compose ps

# View logs
docker-compose logs -f mixology-master
```

The application should now be accessible at `http://your-vps-ip:3000`

## 🔒 Setting up SSL with Nginx

### Option A: Using Nginx Proxy Manager (Recommended for beginners)

1. **Uncomment NPM in docker-compose.yml**

```yaml
# In docker-compose.yml, uncomment the nginx-proxy-manager service
nginx-proxy-manager:
  image: 'jc21/nginx-proxy-manager:latest'
  container_name: nginx-proxy-manager
  restart: unless-stopped
  ports:
    - '80:80'
    - '443:443'
    - '81:81'
  volumes:
    - ./data/npm/data:/data
    - ./data/npm/letsencrypt:/etc/letsencrypt
  networks:
    - mixology-network
```

2. **Update the application port mapping**

```yaml
# Change from "3000:80" to just expose port 80
mixology-master:
  # ... other config ...
  expose:
    - "80"
  # Remove ports section
```

3. **Recreate containers**

```bash
docker-compose down
docker-compose up -d
```

4. **Configure NPM**

- Access NPM at `http://your-vps-ip:81`
- Default login: `admin@example.com` / `changeme`
- Add proxy host:
  - Domain: `mixology.yourdomain.com`
  - Forward Hostname: `mixology-master`
  - Forward Port: `80`
  - Enable "Block Common Exploits"
  - Enable "Websockets Support"
- Request SSL certificate:
  - Go to SSL tab
  - Request Let's Encrypt Certificate
  - Enable "Force SSL"

### Option B: Manual Nginx Configuration

1. **Install Nginx**

```bash
sudo apt install nginx
```

2. **Create Nginx configuration**

```bash
sudo nano /etc/nginx/sites-available/mixology-master
```

```nginx
server {
    listen 80;
    server_name mixology.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

3. **Enable the site**

```bash
sudo ln -s /etc/nginx/sites-available/mixology-master /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

4. **Install Certbot for SSL**

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d mixology.yourdomain.com
```

## 🔧 n8n Integration

### Setting up n8n Webhook

1. **Access your n8n instance**

2. **Create a new workflow** with the following structure:

```
Webhook → AI Agent (OpenAI/GPT) → Respond to Webhook
```

3. **Configure Webhook node:**
  - Path: `/chat`
  - Method: `POST`
  - Response: `Using 'Respond to Webhook' node`

4. **Sample AI Agent prompt:**

```
You are a professional bartender AI assistant. Help users find cocktails based on their preferences and available ingredients.

User message: {{$json.message}}
Available ingredients: {{$json.ingredients}}

Provide helpful, friendly advice about cocktails, recipes, and mixing techniques.
```

5. **Update the webhook URL in your .env file**

## 🔄 Updating the Application

### Using Watchtower (Automatic)

Watchtower is included in docker-compose.yml and will automatically check for updates every hour.

### Manual Update

```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose down
docker-compose up -d --build

# Clean up old images
docker image prune -f
```

## 📊 Monitoring

### View Logs

```bash
# Application logs
docker-compose logs -f mixology-master

# Nginx logs (if using NPM)
docker-compose logs -f nginx-proxy-manager

# All services
docker-compose logs -f
```

### Check Container Status

```bash
# List running containers
docker-compose ps

# Container stats
docker stats $(docker-compose ps -q)
```

### Health Checks

```bash
# Application health
curl http://your-domain.com/health

# Or via Docker
docker exec mixology-master curl -f http://localhost/health
```

## 🛡 Security Hardening

### Firewall Configuration (UFW)

```bash
sudo ufw enable
sudo ufw default deny incoming
sudo ufw default allow outgoing

# Allow SSH
sudo ufw allow ssh

# Allow HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# If using NPM admin panel (restrict to your IP)
sudo ufw allow from YOUR_IP to any port 81

# Check status
sudo ufw status
```

### Fail2ban

```bash
sudo apt install fail2ban
sudo systemctl enable fail2ban
```

### Regular Security Updates

```bash
# Set up automatic updates
sudo apt install unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

## 💾 Backup and Restore

### Backup

```bash
# Create backup directory
mkdir -p ~/backups/mixology-master

# Backup application data
tar -czf ~/backups/mixology-master/$(date +%Y%m%d_%H%M%S).tar.gz \
  -C ~/mixology-master \
  .env docker-compose.yml app nginx.conf

# Backup NPM data (if using)
sudo tar -czf ~/backups/mixology-master/npm-$(date +%Y%m%d_%H%M%S).tar.gz \
  -C ~/mixology-master/data/npm .
```

### Restore

```bash
# Extract backup
tar -xzf ~/backups/mixology-master/BACKUP_FILE.tar.gz -C ~/mixology-master

# Restore NPM data (if using)
sudo tar -xzf ~/backups/mixology-master/npm-BACKUP_FILE.tar.gz -C ~/mixology-master/data/npm

# Restart services
docker-compose down
docker-compose up -d
```

## 🐛 Troubleshooting

### Common Issues

1. **Port 80 already in use**
   ```bash
   sudo lsof -i :80
   sudo systemctl stop apache2  # or nginx
   ```

2. **Docker permission denied**
   ```bash
   sudo usermod -aG docker $USER
   newgrp docker
   ```

3. **Application not starting**
   ```bash
   docker-compose logs mixology-master
   docker-compose exec mixology-master ls -la /usr/share/nginx/html/
   ```

4. **SSL certificate issues**
   ```bash
   sudo certbot renew --dry-run
   ```

### Debug Mode

```bash
# Start in debug mode with more logs
docker-compose -f docker-compose.yml -f docker-compose.debug.yml up
```

Create `docker-compose.debug.yml`:

```yaml
version: '3.8'
services:
  mixology-master:
    environment:
      - NODE_ENV=development
      - DEBUG=true
    ports:
      - "3000:80"  # Expose port for direct access
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Nginx Proxy Manager Docs](https://nginxproxymanager.com/guide/)
- [n8n Documentation](https://docs.n8n.io/)
- [Let's Encrypt Documentation](https://letsencrypt.org/docs/)

## 🤝 Support

If you encounter issues:

1. Check the logs first
2. Ensure all environment variables are set correctly
3. Verify n8n webhook is accessible
4. Check firewall and DNS settings

---

**Happy mixing!** 🍹
