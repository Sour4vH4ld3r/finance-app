# Docker Deployment Guide - Wealth Warriors Hub

## Overview

Deploy Finance Manager app and blog to **210.79.129.141** using Docker.

**Domains:**
- `finance.wealthwarriorshub.com` - Finance Manager App (React + Node.js API)
- `wealthwarriorshub.com` - Financial Blog (WordPress/Static)

**Server:** Ubuntu 24.04 on 210.79.129.141

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     210.79.129.141                          │
├─────────────────────────────────────────────────────────────┤
│  Nginx (Port 80/443) - SSL Termination & Reverse Proxy     │
├─────────────────────────────────────────────────────────────┤
│  Docker Containers:                                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ finance.wealthwarriorshub.com                        │  │
│  │  - Frontend (React + Vite)    → Port 3006           │  │
│  │  - Backend API (Node.js)      → Port 5002           │  │
│  │  - MongoDB (Container)         → Port 27017         │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ wealthwarriorshub.com                                │  │
│  │  - Blog (WordPress/Nginx)     → Port 3007           │  │
│  │  - MySQL (if WordPress)       → Port 3308           │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## Pre-requisites on Server

### 1. Install Docker & Docker Compose

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker

# Install Docker Compose
sudo apt install docker-compose -y

# Verify installation
docker --version
docker-compose --version
```

### 2. Install Nginx (if not already installed)

```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
```

### 3. Install Certbot for SSL

```bash
sudo apt install certbot python3-certbot-nginx -y
```

---

## Project Structure on Server

```
/home/ubuntu/
├── finance-app/
│   ├── docker-compose.yml
│   ├── Dockerfile.frontend
│   ├── Dockerfile.backend
│   ├── .env
│   ├── frontend/          (React app)
│   ├── server/            (Node.js API)
│   └── nginx.conf
│
└── blog/
    ├── docker-compose.yml
    └── wordpress/         (Blog files)
```

---

## Step 1: Create Docker Files

### 1.1 Dockerfile for Frontend (React + Vite)

Create `Dockerfile.frontend`:

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the app
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx config
COPY nginx-frontend.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### 1.2 Dockerfile for Backend (Node.js API)

Create `Dockerfile.backend`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY server/package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy server code
COPY server/ ./

EXPOSE 5002

CMD ["node", "server.cjs"]
```

### 1.3 Docker Compose for Finance App

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7
    container_name: finance-mongodb
    restart: always
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_ROOT_USER}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_ROOT_PASSWORD}
      MONGO_INITDB_DATABASE: finance_manager
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
      - ./mongo-init.js:/docker-entrypoint-initdb.d/mongo-init.js:ro
    networks:
      - finance-network

  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    container_name: finance-backend
    restart: always
    ports:
      - "5002:5002"
    environment:
      - NODE_ENV=production
      - PORT=5002
      - MONGODB_URI=mongodb://${MONGO_ROOT_USER}:${MONGO_ROOT_PASSWORD}@mongodb:27017/finance_manager?authSource=admin
      - CLERK_PUBLISHABLE_KEY=${CLERK_PUBLISHABLE_KEY}
    depends_on:
      - mongodb
    networks:
      - finance-network
    volumes:
      - ./logs:/app/logs

  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    container_name: finance-frontend
    restart: always
    ports:
      - "3006:80"
    environment:
      - VITE_API_URL=https://finance.wealthwarriorshub.com/api
      - VITE_CLERK_PUBLISHABLE_KEY=${CLERK_PUBLISHABLE_KEY}
    depends_on:
      - backend
    networks:
      - finance-network

volumes:
  mongodb_data:

networks:
  finance-network:
    driver: bridge
```

### 1.4 Environment Variables

Create `.env` file:

```bash
# MongoDB
MONGO_ROOT_USER=financeadmin
MONGO_ROOT_PASSWORD=YOUR_SECURE_PASSWORD_HERE

# Clerk Authentication
CLERK_PUBLISHABLE_KEY=pk_test_your_key_here

# MongoDB Connection (for backend)
MONGODB_URI=mongodb://financeadmin:YOUR_SECURE_PASSWORD_HERE@mongodb:27017/finance_manager?authSource=admin

# Node Environment
NODE_ENV=production
PORT=5002

# Frontend
VITE_API_URL=https://finance.wealthwarriorshub.com/api
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
```

### 1.5 Nginx Config for Frontend Container

Create `nginx-frontend.conf`:

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 1.6 MongoDB Initialization Script

Create `mongo-init.js`:

```javascript
db = db.getSiblingDB('finance_manager');

db.createUser({
  user: 'financeuser',
  pwd: 'YOUR_APP_PASSWORD_HERE',
  roles: [
    {
      role: 'readWrite',
      db: 'finance_manager'
    }
  ]
});

// Create collections
db.createCollection('transactions');
db.createCollection('budgets');
db.createCollection('users');

// Create indexes
db.transactions.createIndex({ userId: 1, date: -1 });
db.transactions.createIndex({ userId: 1, type: 1 });
db.budgets.createIndex({ userId: 1 });
db.users.createIndex({ clerkId: 1 }, { unique: true });

print('Database initialized successfully');
```

---

## Step 2: Nginx Configuration on Host

### 2.1 Finance App Nginx Config

Create `/etc/nginx/sites-available/finance.wealthwarriorshub.com`:

```nginx
# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name finance.wealthwarriorshub.com;
    return 301 https://$server_name$request_uri;
}

# HTTPS Configuration
server {
    listen 443 ssl http2;
    server_name finance.wealthwarriorshub.com;

    # SSL Certificates (will be added by Certbot)
    ssl_certificate /etc/letsencrypt/live/finance.wealthwarriorshub.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/finance.wealthwarriorshub.com/privkey.pem;
    
    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;
    
    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Logging
    access_log /var/log/nginx/finance.wealthwarriorshub.com.access.log;
    error_log /var/log/nginx/finance.wealthwarriorshub.com.error.log;

    # API Proxy
    location /api {
        proxy_pass http://localhost:5002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # CORS Headers
        add_header Access-Control-Allow-Origin "https://finance.wealthwarriorshub.com" always;
        add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS" always;
        add_header Access-Control-Allow-Headers "Content-Type, Authorization" always;
        add_header Access-Control-Allow-Credentials "true" always;
    }

    # Frontend Proxy
    location / {
        proxy_pass http://localhost:3006;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 2.2 Blog Nginx Config

Create `/etc/nginx/sites-available/wealthwarriorshub.com`:

```nginx
# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name wealthwarriorshub.com www.wealthwarriorshub.com;
    return 301 https://wealthwarriorshub.com$request_uri;
}

# Redirect www to non-www
server {
    listen 443 ssl http2;
    server_name www.wealthwarriorshub.com;
    
    ssl_certificate /etc/letsencrypt/live/wealthwarriorshub.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/wealthwarriorshub.com/privkey.pem;
    
    return 301 https://wealthwarriorshub.com$request_uri;
}

# Main Blog Configuration
server {
    listen 443 ssl http2;
    server_name wealthwarriorshub.com;

    # SSL Certificates
    ssl_certificate /etc/letsencrypt/live/wealthwarriorshub.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/wealthwarriorshub.com/privkey.pem;
    
    # SSL Configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Logging
    access_log /var/log/nginx/wealthwarriorshub.com.access.log;
    error_log /var/log/nginx/wealthwarriorshub.com.error.log;

    # Proxy to WordPress container
    location / {
        proxy_pass http://localhost:3007;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## Step 3: Deployment Commands

### 3.1 Prepare Local Machine

```bash
# Navigate to project
cd /Users/souravhalder/Downloads/\ financial-management/finance-app

# Create deployment package
tar -czf finance-app.tar.gz \
  --exclude='node_modules' \
  --exclude='.git' \
  --exclude='dist' \
  --exclude='.env.local' \
  .
```

### 3.2 Transfer to Server

```bash
# Copy files to server
scp finance-app.tar.gz ubuntu@210.79.129.141:~/

# SSH into server
ssh ubuntu@210.79.129.141
```

### 3.3 Setup on Server

```bash
# Extract files
cd ~
mkdir -p finance-app
tar -xzf finance-app.tar.gz -C finance-app/
cd finance-app

# Create .env file
nano .env
# (Add your environment variables)

# Build and start containers
docker-compose build
docker-compose up -d

# Check status
docker-compose ps
docker-compose logs -f
```

### 3.4 Configure Nginx

```bash
# Enable sites
sudo ln -s /etc/nginx/sites-available/finance.wealthwarriorshub.com /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/wealthwarriorshub.com /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### 3.5 Setup SSL Certificates

```bash
# Install certificates for finance app
sudo certbot --nginx -d finance.wealthwarriorshub.com

# Install certificates for blog
sudo certbot --nginx -d wealthwarriorshub.com -d www.wealthwarriorshub.com

# Test auto-renewal
sudo certbot renew --dry-run
```

---

## Step 4: DNS Configuration

Add these DNS records to your domain registrar:

```
Type    Name                            Value               TTL
A       finance.wealthwarriorshub.com   210.79.129.141     3600
A       wealthwarriorshub.com           210.79.129.141     3600
A       www.wealthwarriorshub.com       210.79.129.141     3600
```

---

## Step 5: Verification

### Test Containers

```bash
# Check running containers
docker ps

# Check logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb

# Test MongoDB connection
docker exec -it finance-mongodb mongosh -u financeadmin -p
```

### Test Endpoints

```bash
# Health check
curl https://finance.wealthwarriorshub.com/api/health

# Frontend
curl -I https://finance.wealthwarriorshub.com

# Blog
curl -I https://wealthwarriorshub.com
```

---

## Management Commands

### Start/Stop Services

```bash
# Start all containers
docker-compose up -d

# Stop all containers
docker-compose down

# Restart specific service
docker-compose restart backend

# View logs
docker-compose logs -f [service_name]
```

### Update Application

```bash
# Pull latest code
cd ~/finance-app
git pull  # or upload new files

# Rebuild and restart
docker-compose build
docker-compose up -d

# Clean old images
docker image prune -f
```

### Database Backup

```bash
# Backup MongoDB
docker exec finance-mongodb mongodump \
  --username financeadmin \
  --password YOUR_PASSWORD \
  --authenticationDatabase admin \
  --out /data/backup

# Copy backup to host
docker cp finance-mongodb:/data/backup ~/mongodb-backup-$(date +%Y%m%d)
```

---

## Monitoring

### Check Resources

```bash
# Docker stats
docker stats

# Disk usage
docker system df

# Container logs
docker-compose logs --tail=100 -f
```

### Nginx Logs

```bash
# Access logs
sudo tail -f /var/log/nginx/finance.wealthwarriorshub.com.access.log

# Error logs
sudo tail -f /var/log/nginx/finance.wealthwarriorshub.com.error.log
```

---

## Troubleshooting

### Container Issues

```bash
# Check container status
docker-compose ps

# Inspect container
docker inspect finance-backend

# Access container shell
docker exec -it finance-backend sh

# View container logs
docker logs finance-backend --tail=100 -f
```

### Network Issues

```bash
# Check Docker networks
docker network ls
docker network inspect finance-app_finance-network

# Test connectivity between containers
docker exec finance-backend ping mongodb
```

### SSL Issues

```bash
# Check certificates
sudo certbot certificates

# Renew certificates
sudo certbot renew

# Test SSL
curl -vI https://finance.wealthwarriorshub.com
```

---

## Security Checklist

- [ ] Update .env with secure passwords
- [ ] Configure firewall (UFW)
- [ ] Enable automatic security updates
- [ ] Setup fail2ban
- [ ] Regular backups automated
- [ ] Monitor logs for suspicious activity
- [ ] Keep Docker images updated
- [ ] Use non-root users in containers

---

## Port Summary

| Service | Port | Container | Access |
|---------|------|-----------|--------|
| Frontend | 3006 | finance-frontend | Internal |
| Backend API | 5002 | finance-backend | Internal |
| MongoDB | 27017 | finance-mongodb | Internal |
| Blog | 3007 | blog-wordpress | Internal |
| MySQL | 3308 | blog-mysql | Internal |
| Nginx | 80/443 | Host | Public |

---

## Backup & Restore

### Automated Daily Backup Script

Create `~/backup-finance.sh`:

```bash
#!/bin/bash
BACKUP_DIR=~/backups/finance-$(date +%Y%m%d)
mkdir -p $BACKUP_DIR

# Backup MongoDB
docker exec finance-mongodb mongodump \
  --username financeadmin \
  --password YOUR_PASSWORD \
  --authenticationDatabase admin \
  --out /data/backup

docker cp finance-mongodb:/data/backup $BACKUP_DIR/mongodb

# Backup application files
tar -czf $BACKUP_DIR/app-files.tar.gz ~/finance-app

# Keep only last 7 days
find ~/backups -type d -mtime +7 -exec rm -rf {} +
```

### Setup Cron Job

```bash
crontab -e

# Add this line for daily backup at 2 AM
0 2 * * * /home/ubuntu/backup-finance.sh
```

---

**Status:** Ready for deployment
**Last Updated:** 2025-10-04
**Deployed:** Pending
