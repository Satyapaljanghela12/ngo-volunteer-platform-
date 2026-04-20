# AWS EC2 Deployment Guide

Complete guide to deploy your Volunteer-NGO Connect platform on AWS EC2.

## Prerequisites

- AWS Account
- Domain name (optional but recommended)
- MongoDB Atlas account (already configured)
- Basic knowledge of SSH and Linux commands

## Part 1: Launch EC2 Instance

### Step 1: Create EC2 Instance

1. Log in to [AWS Console](https://console.aws.amazon.com/)
2. Navigate to EC2 Dashboard
3. Click "Launch Instance"

### Step 2: Configure Instance

**Name and Tags:**
- Name: `volunteer-ngo-connect-server`

**Application and OS Images (AMI):**
- Select: Ubuntu Server 22.04 LTS (Free tier eligible)
- Architecture: 64-bit (x86)

**Instance Type:**
- Select: `t2.small` or `t2.medium` (recommended for production)
- For testing: `t2.micro` (free tier, but may be slow)

**Key Pair:**
- Click "Create new key pair"
- Name: `volunteer-ngo-key`
- Type: RSA
- Format: `.pem` (for Mac/Linux) or `.ppk` (for Windows with PuTTY)
- Download and save securely

**Network Settings:**
- Create security group: `volunteer-ngo-sg`
- Allow SSH traffic from: Your IP
- Allow HTTPS traffic from: Anywhere
- Allow HTTP traffic from: Anywhere

**Configure Storage:**
- Size: 20 GB (minimum)
- Type: gp3

### Step 3: Configure Security Group

After launching, edit security group to add custom rules:

1. Go to EC2 → Security Groups
2. Select your security group
3. Edit Inbound Rules:

```
Type            Protocol    Port Range    Source          Description
SSH             TCP         22            Your IP         SSH access
HTTP            TCP         80            0.0.0.0/0       HTTP access
HTTPS           TCP         443           0.0.0.0/0       HTTPS access
Custom TCP      TCP         3000          0.0.0.0/0       Next.js app
```

## Part 2: Connect to EC2 Instance

### For Mac/Linux:

```bash
# Set permissions for key file
chmod 400 volunteer-ngo-key.pem

# Connect to instance
ssh -i volunteer-ngo-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

### For Windows:

Use PuTTY or Windows Terminal with the `.ppk` key file.

## Part 3: Server Setup

### Step 1: Update System

```bash
sudo apt update
sudo apt upgrade -y
```

### Step 2: Install Node.js and npm

```bash
# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version
```

### Step 3: Install PM2 (Process Manager)

```bash
sudo npm install -g pm2
```

### Step 4: Install Nginx (Reverse Proxy)

```bash
sudo apt install -y nginx
```

### Step 5: Install Git

```bash
sudo apt install -y git
```

## Part 4: Deploy Application

### Step 1: Clone Repository

```bash
# Navigate to home directory
cd ~

# Clone your repository (replace with your repo URL)
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Navigate to project
cd YOUR_REPO_NAME
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

```bash
# Create .env.local file
nano .env.local
```

Add your environment variables:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority&appName=YourApp
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=production
```

Save and exit (Ctrl+X, then Y, then Enter)

### Step 4: Build Application

```bash
npm run build
```

### Step 5: Start with PM2

```bash
# Start the application with PM2
pm2 start server.js --name volunteer-ngo-app

# Save PM2 configuration
pm2 save

# Setup PM2 to start on system boot
pm2 startup
# Copy and run the command that PM2 outputs
```

### Step 6: Verify Application

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs volunteer-ngo-app

# Check if app is running
curl http://localhost:3000
```

## Part 5: Configure Nginx

### Step 1: Create Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/volunteer-ngo
```

Add this configuration:

```nginx
server {
    listen 80;
    server_name YOUR_DOMAIN_OR_IP;

    # Increase buffer sizes for large requests
    client_max_body_size 10M;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Socket.IO specific configuration
    location /socket.io/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Replace `YOUR_DOMAIN_OR_IP` with your domain or EC2 public IP.

### Step 2: Enable Configuration

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/volunteer-ngo /etc/nginx/sites-enabled/

# Remove default configuration
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

## Part 6: Setup SSL with Let's Encrypt (Optional but Recommended)

### Step 1: Install Certbot

```bash
sudo apt install -y certbot python3-certbot-nginx
```

### Step 2: Obtain SSL Certificate

```bash
# Replace with your domain
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Follow the prompts:
- Enter email address
- Agree to terms
- Choose whether to redirect HTTP to HTTPS (recommended: Yes)

### Step 3: Auto-renewal

Certbot automatically sets up renewal. Test it:

```bash
sudo certbot renew --dry-run
```

## Part 7: Domain Configuration (If Using Custom Domain)

### Step 1: Configure DNS

In your domain registrar (GoDaddy, Namecheap, etc.):

1. Add A Record:
   - Type: A
   - Name: @
   - Value: YOUR_EC2_PUBLIC_IP
   - TTL: 3600

2. Add A Record for www:
   - Type: A
   - Name: www
   - Value: YOUR_EC2_PUBLIC_IP
   - TTL: 3600

Wait 5-30 minutes for DNS propagation.

## Part 8: Useful PM2 Commands

```bash
# View application status
pm2 status

# View logs
pm2 logs volunteer-ngo-app

# Restart application
pm2 restart volunteer-ngo-app

# Stop application
pm2 stop volunteer-ngo-app

# Delete application from PM2
pm2 delete volunteer-ngo-app

# Monitor resources
pm2 monit
```

## Part 9: Update Application

When you need to deploy updates:

```bash
# Navigate to project directory
cd ~/YOUR_REPO_NAME

# Pull latest changes
git pull origin main

# Install any new dependencies
npm install

# Rebuild application
npm run build

# Restart PM2
pm2 restart volunteer-ngo-app
```

## Part 10: Monitoring and Maintenance

### Check Application Health

```bash
# Check if app is responding
curl http://localhost:3000

# Check Nginx status
sudo systemctl status nginx

# Check disk space
df -h

# Check memory usage
free -h

# View system logs
sudo journalctl -xe
```

### Setup Monitoring

```bash
# Install PM2 monitoring (optional)
pm2 install pm2-logrotate

# Configure log rotation
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

## Troubleshooting

### Application won't start

```bash
# Check PM2 logs
pm2 logs volunteer-ngo-app --lines 100

# Check if port 3000 is in use
sudo lsof -i :3000

# Restart application
pm2 restart volunteer-ngo-app
```

### Nginx errors

```bash
# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### MongoDB connection issues

- Verify MongoDB Atlas allows connections from EC2 IP
- Check environment variables are set correctly
- Test connection string

### Socket.IO not working

- Verify security group allows traffic on port 3000
- Check Nginx WebSocket configuration
- Ensure Socket.IO client connects to correct URL

## Security Best Practices

1. **Keep system updated:**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Setup firewall (UFW):**
   ```bash
   sudo ufw allow 22
   sudo ufw allow 80
   sudo ufw allow 443
   sudo ufw enable
   ```

3. **Change SSH port (optional):**
   ```bash
   sudo nano /etc/ssh/sshd_config
   # Change Port 22 to another port
   sudo systemctl restart sshd
   ```

4. **Disable root login:**
   ```bash
   sudo nano /etc/ssh/sshd_config
   # Set: PermitRootLogin no
   sudo systemctl restart sshd
   ```

5. **Setup automatic security updates:**
   ```bash
   sudo apt install unattended-upgrades
   sudo dpkg-reconfigure --priority=low unattended-upgrades
   ```

## Cost Optimization

- Use t2.micro for testing (free tier)
- Stop instance when not in use
- Use Elastic IP to maintain same IP address
- Monitor billing dashboard regularly
- Consider Reserved Instances for long-term use

## Next Steps

1. Setup automated backups
2. Configure CloudWatch monitoring
3. Setup CI/CD pipeline with GitHub Actions
4. Implement load balancing (for scaling)
5. Setup staging environment

## Support

If you encounter issues:
- Check PM2 logs: `pm2 logs`
- Check Nginx logs: `sudo tail -f /var/log/nginx/error.log`
- Verify security group settings
- Ensure MongoDB Atlas whitelist includes EC2 IP

---

Your application should now be live at:
- HTTP: `http://YOUR_EC2_IP` or `http://yourdomain.com`
- HTTPS: `https://yourdomain.com` (if SSL configured)
