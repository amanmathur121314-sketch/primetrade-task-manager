# Deployment Guide

## Option 1: Docker Compose (Recommended)

```bash
# Clone repo
git clone <repo-url>
cd primetrade-backend

# Set environment variables
export JWT_SECRET=your_super_secret_key
export ADMIN_KEY=your_admin_key

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop
docker-compose down
```

## Option 2: Manual Deployment

### Backend (Ubuntu/Debian)

```bash
# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql

# Setup database
sudo -u postgres psql -c "CREATE DATABASE primetrade_db;"
sudo -u postgres psql -d primetrade_db -f backend/database/schema.sql

# Deploy backend
cd backend
npm install --production
cp .env.example .env
# Edit .env with production values
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run build
# Serve build/ folder with Nginx or any static server
```

### Nginx Reverse Proxy

```nginx
server {
    listen 80;
    server_name api.primetrade.ai;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Option 3: Heroku

```bash
# Backend
cd backend
heroku create primetrade-api
heroku addons:create heroku-postgresql:mini
heroku config:set JWT_SECRET=your_secret
heroku config:set ADMIN_REGISTRATION_KEY=your_key
git push heroku main

# Frontend
cd frontend
heroku create primetrade-app --buildpack https://buildpack-registry.s3.amazonaws.com/buildpacks/mars/create-react-app.tgz
git push heroku main
```

## Option 4: Railway/Render

1. Connect GitHub repo
2. Add PostgreSQL service
3. Set environment variables
4. Deploy

## Production Checklist

- [ ] Change default JWT_SECRET
- [ ] Change default ADMIN_REGISTRATION_KEY
- [ ] Enable HTTPS (Let's Encrypt)
- [ ] Set up logging (Winston/Pino)
- [ ] Add monitoring (PM2, New Relic)
- [ ] Configure CORS for production domain
- [ ] Set up database backups
- [ ] Enable Redis for session caching (optional)
