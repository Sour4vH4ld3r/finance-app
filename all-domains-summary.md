# Complete Domain Summary - Multi-Site Server

**Server:** `210.79.129.141` | **Ubuntu 24.04** | **Last Updated:** September 2025

---

## Active Domains Overview

| Domain | Technology | Port | Status | SSL | Purpose |
|--------|------------|------|--------|-----|---------|
| souravhalder.in | Next.js | 3005 | 🔴 502 Error | ✅ | Personal Portfolio |
| sujoydasmotivation.com | Next.js Static | serve:3004 | ✅ Live | ✅ | Motivation Website |
| ghoshdriverandayacenter.com | PHP 8.3 | Direct/8080 | ✅ Live | ✅ | Driver Services |
| projects.orbitdynamix.in | PHP/HTML | Direct | ✅ Live | ✅ | Project Showcase |

## Removed/Inactive Domains

| Domain | Status | Notes |
|--------|--------|-------|
| fitness.souravhalder.in | 🔴 Removed | DibsFitness - Turned off by request |
| orbitdynamix.com | 🔴 Removed | React/Vite - Cleaned up |

---

## Detailed Domain Information

### 1. souravhalder.in (Portfolio)
```
Technology: Next.js
Port: 3005
Status: 🔴 502 Bad Gateway
SSL: ✅ Active
Path: /home/ubuntu/sourav-portfolio
PM2 Process: portfolio (errored)
Issues: Build configuration problems
```

**Current Issues:**
- PM2 process showing "errored" status
- Next.js looking for 'dist' directory but build creates '.next'
- Application fails to start properly

**Fix Commands:**
```bash
cd ~/sourav-portfolio
npm run build
pm2 restart portfolio
```

### 2. sujoydasmotivation.com (Motivation Site)
```
Technology: Next.js (Static Export)
Port: serve on 3004
Status: ✅ Live and Working
SSL: ✅ Active (Auto-renewal)
Path: /home/ubuntu/sujoy-das-motivation
PM2 Process: sujoydasmotivation (online)
Features: Static site generation, motivational content
```

**Configuration:**
- Built with `output: 'export'` in next.config.js
- Served using `serve` package via PM2
- Optimized for static hosting

### 3. ghoshdriverandayacenter.com (Driver Services)
```
Technology: PHP 8.3-FPM + Nginx
Port: Direct serving (also accessible on 8080)
Status: ✅ Live and Working  
SSL: ✅ Active (Auto-renewal)
Path: /var/www/ghoshdriverandayacenter.com
Features: Driver and Aya center services
```

**Configuration:**
- Direct PHP file serving through Nginx
- PHP 8.3-FPM backend processing
- Traditional LAMP-style setup

### 4. projects.orbitdynamix.in (Project Showcase)
```
Technology: PHP/HTML Multi-project hosting
Port: Direct serving
Status: ✅ Live (Recently deployed)
SSL: ✅ Active 
Path: /var/www/projects.orbitdynamix.in
Features: Multi-project hosting, tikel project
```

**Structure:**
```
/var/www/projects.orbitdynamix.in/
├── index.php (Projects listing)
├── tikel/ (Tikel project)
└── [future projects]/
```

---

## Server Architecture

### Port Allocation
```
Port 80/443: Nginx (SSL termination, reverse proxy)
Port 3004: sujoydasmotivation.com (serve)
Port 3005: souravhalder.in (Next.js - currently broken)
Port 8080: ghoshdriverandayacenter.com (alternative access)
Direct: projects.orbitdynamix.in (Nginx static serving)
Direct: ghoshdriverandayacenter.com (Nginx + PHP-FPM)
```

### SSL Certificates Status
```bash
# All certificates managed by Let's Encrypt with auto-renewal
/etc/letsencrypt/live/souravhalder.in/ ✅
/etc/letsencrypt/live/sujoydasmotivation.com/ ✅  
/etc/letsencrypt/live/ghoshdriverandayacenter.com/ ✅
/etc/letsencrypt/live/projects.orbitdynamix.in/ ✅
```

### PM2 Processes
```
sujoydasmotivation: online (serve)
portfolio: errored (needs fixing)
```

---

## DNS Configuration

All domains should have these DNS records pointing to `210.79.129.141`:

| Domain | Record Type | Value |
|--------|-------------|-------|
| souravhalder.in | A | 210.79.129.141 |
| www.souravhalder.in | A | 210.79.129.141 |
| sujoydasmotivation.com | A | 210.79.129.141 |
| www.sujoydasmotivation.com | A | 210.79.129.141 |
| ghoshdriverandayacenter.com | A | 210.79.129.141 |
| www.ghoshdriverandayacenter.com | A | 210.79.129.141 |
| projects.orbitdynamix.in | CNAME | orbitdynamix.in |

---

## Quick Management Commands

### Check All Services
```bash
pm2 status                              # PM2 processes
sudo systemctl status nginx             # Web server
sudo systemctl status php8.3-fpm        # PHP processor
sudo certbot certificates               # SSL certificates
```

### Test All Sites
```bash
curl -I https://souravhalder.in
curl -I https://sujoydasmotivation.com  
curl -I https://ghoshdriverandayacenter.com
curl -I https://projects.orbitdynamix.in
```

### Service Management
```bash
pm2 restart all                         # Restart all PM2 processes
sudo systemctl reload nginx             # Reload Nginx
sudo nginx -t                           # Test Nginx config
```

---

## Deployment Scripts

### Available Scripts
```
~/deploy-sujoydasmotivation.sh          # Motivation site updates
~/deploy-php.sh                         # PHP site updates  
/var/www/projects.orbitdynamix.in/update-tikel.sh  # Tikel project updates
```

### Update Commands
```bash
# Update motivation site
~/deploy-sujoydasmotivation.sh

# Update tikel project
sudo /var/www/projects.orbitdynamix.in/update-tikel.sh
```

---

## Current Issues & Fixes Needed

### Priority 1: Portfolio Site (souravhalder.in)
**Issue:** 502 Bad Gateway, PM2 process errored
**Fix Required:**
```bash
cd ~/sourav-portfolio
npm run build
pm2 delete portfolio
PORT=3005 pm2 start npm --name "portfolio" -- start
pm2 save
```

### Priority 2: Performance Optimization
- Monitor resource usage
- Optimize image delivery
- Implement proper caching headers

---

## Server Resources

### Current Usage
- **RAM:** Monitor with `free -h`
- **Disk:** Monitor with `df -h` 
- **CPU:** Monitor with `htop`
- **Network:** All sites on single IP with SSL

### Log Locations
```
PM2 Logs: ~/.pm2/logs/
Nginx Logs: /var/log/nginx/
PHP Logs: /var/log/php8.3-fpm.log
SSL Logs: /var/log/letsencrypt/
```

---

## Backup Strategy

### Automated Backups
- PM2 configurations saved
- Website files backed up before deployments
- SSL certificates auto-managed by Certbot

### Manual Backup Locations
```
/var/backups/website/                   # Portfolio backups
/var/backups/sujoydasmotivation/        # Motivation site backups
/var/backups/php-sites/                 # PHP sites backups
```

---

## Summary Status

**Working Sites (3/4):**
- ✅ sujoydasmotivation.com - Fully operational
- ✅ ghoshdriverandayacenter.com - Fully operational  
- ✅ projects.orbitdynamix.in - Recently deployed, working

**Needs Attention (1/4):**
- 🔴 souravhalder.in - Portfolio site needs PM2/build fix

**Removed Sites:**
- fitness.souravhalder.in (DibsFitness)
- orbitdynamix.com (React site)

**Overall Server Health:** Good - 75% sites operational, SSL secured, auto-renewing certificates