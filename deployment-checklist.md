# AWS EC2 Deployment Checklist

Use this checklist to ensure you complete all deployment steps.

## Pre-Deployment

- [ ] AWS account created and verified
- [ ] MongoDB Atlas database configured
- [ ] MongoDB Atlas allows connections from anywhere (0.0.0.0/0) or specific EC2 IP
- [ ] Domain name purchased (optional)
- [ ] Code pushed to GitHub repository

## EC2 Instance Setup

- [ ] EC2 instance launched (Ubuntu 22.04 LTS)
- [ ] Instance type selected (t2.small or t2.medium recommended)
- [ ] Key pair created and downloaded (.pem file saved securely)
- [ ] Security group configured with ports: 22, 80, 443, 3000
- [ ] Elastic IP allocated and associated (optional but recommended)
- [ ] Successfully connected to EC2 via SSH

## Server Configuration

- [ ] System updated (`sudo apt update && sudo apt upgrade -y`)
- [ ] Node.js 20.x installed
- [ ] npm verified working
- [ ] PM2 installed globally
- [ ] Nginx installed
- [ ] Git installed
- [ ] UFW firewall configured

## Application Deployment

- [ ] Repository cloned to EC2
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` file created with correct values:
  - [ ] MONGODB_URI
  - [ ] JWT_SECRET
  - [ ] NODE_ENV=production
- [ ] Application built successfully (`npm run build`)
- [ ] Application started with PM2
- [ ] PM2 configured to start on boot
- [ ] Application accessible on `http://localhost:3000`

## Nginx Configuration

- [ ] Nginx configuration file created
- [ ] Domain/IP address updated in config
- [ ] Configuration symlinked to sites-enabled
- [ ] Default site disabled
- [ ] Nginx configuration tested (`sudo nginx -t`)
- [ ] Nginx restarted
- [ ] Application accessible via public IP/domain on port 80

## SSL Setup (Optional but Recommended)

- [ ] Domain DNS configured (A records pointing to EC2 IP)
- [ ] DNS propagation verified
- [ ] Certbot installed
- [ ] SSL certificate obtained
- [ ] HTTPS working correctly
- [ ] HTTP to HTTPS redirect configured
- [ ] Auto-renewal tested

## Testing

- [ ] Homepage loads correctly
- [ ] Login/Signup working
- [ ] MongoDB connection successful
- [ ] API endpoints responding
- [ ] Socket.IO real-time messaging working
- [ ] File uploads working (if applicable)
- [ ] Mobile responsive design verified

## Monitoring & Maintenance

- [ ] PM2 logs reviewed (`pm2 logs`)
- [ ] Nginx logs reviewed
- [ ] Application health check setup
- [ ] PM2 log rotation configured
- [ ] Automatic security updates enabled
- [ ] Backup strategy planned

## Security

- [ ] SSH key-based authentication only
- [ ] Root login disabled
- [ ] UFW firewall enabled
- [ ] Security group rules minimized
- [ ] Environment variables secured
- [ ] MongoDB connection string secured
- [ ] JWT secret is strong and unique

## Documentation

- [ ] EC2 instance details documented (IP, region, instance ID)
- [ ] Deployment process documented
- [ ] Update procedure documented
- [ ] Team members have access to necessary credentials

## Post-Deployment

- [ ] Application URL shared with stakeholders
- [ ] Performance monitoring setup
- [ ] Error tracking configured (optional)
- [ ] Analytics setup (optional)
- [ ] Backup schedule established

## Common Issues Checklist

If something doesn't work, check:

- [ ] Security group allows traffic on required ports
- [ ] MongoDB Atlas whitelist includes EC2 IP
- [ ] Environment variables are set correctly
- [ ] PM2 process is running (`pm2 status`)
- [ ] Nginx is running (`sudo systemctl status nginx`)
- [ ] No port conflicts (check with `sudo lsof -i :3000`)
- [ ] Sufficient disk space (`df -h`)
- [ ] Sufficient memory (`free -h`)

## Quick Commands Reference

```bash
# Check application status
pm2 status

# View logs
pm2 logs volunteer-ngo-app

# Restart application
pm2 restart volunteer-ngo-app

# Check Nginx status
sudo systemctl status nginx

# Restart Nginx
sudo systemctl restart nginx

# View Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Check disk space
df -h

# Check memory
free -h
```

## Emergency Contacts

- AWS Support: [AWS Console](https://console.aws.amazon.com/support/)
- MongoDB Atlas Support: [MongoDB Support](https://support.mongodb.com/)

---

**Deployment Date:** _______________

**Deployed By:** _______________

**EC2 Instance IP:** _______________

**Domain:** _______________
