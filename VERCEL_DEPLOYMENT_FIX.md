# Vercel Deployment Fix Guide

## Issues Identified

1. ❌ Environment variables not configured in Vercel
2. ❌ Socket.IO requires a persistent server (not compatible with Vercel's serverless)
3. ❌ API routes returning 500 errors

## Solutions

### 1. Add Environment Variables to Vercel

**Go to your Vercel project:**
1. Open your project on Vercel dashboard
2. Go to **Settings** → **Environment Variables**
3. Add these variables:

```
MONGODB_URI=mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

4. Click **Save**
5. **Redeploy** your application

---

### 2. Socket.IO Issue (Critical)

**Problem:** Vercel uses serverless functions, but Socket.IO needs a persistent server.

**Solution Options:**

#### Option A: Disable Socket.IO for Vercel (Quick Fix)
The app will work without real-time features. Messages will still work but won't be instant.

#### Option B: Use a Separate Server for Socket.IO (Recommended)
Deploy Socket.IO server separately on:
- Railway.app (free tier available)
- Render.com (free tier available)
- Heroku (paid)

#### Option C: Use Vercel-Compatible Real-time Solution
Replace Socket.IO with:
- Pusher (free tier: 100 connections)
- Ably (free tier available)
- Supabase Realtime (free tier available)

---

### 3. Fix API Routes for Vercel

Vercel requires specific configurations for API routes.

---

## Quick Fix: Deploy Without Socket.IO

I'll help you create a version that works on Vercel without Socket.IO.

### Step 1: Update package.json

Remove the custom server script.

### Step 2: Disable Socket.IO in Components

We'll make Socket.IO optional so the app works without it.

### Step 3: Redeploy

After making changes, push to GitHub and Vercel will auto-deploy.

---

## Detailed Steps

### 1. Configure Environment Variables in Vercel

**Via Vercel Dashboard:**
1. Go to https://vercel.com/dashboard
2. Select your project
3. Click **Settings**
4. Click **Environment Variables**
5. Add each variable:
   - Name: `MONGODB_URI`
   - Value: `mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
   - Environment: Production, Preview, Development (select all)
   - Click **Save**
   
   - Name: `JWT_SECRET`
   - Value: `your-super-secret-jwt-key-change-this-in-production`
   - Environment: Production, Preview, Development (select all)
   - Click **Save**

6. Go to **Deployments** tab
7. Click the three dots on the latest deployment
8. Click **Redeploy**

**Via Vercel CLI:**
```bash
vercel env add MONGODB_URI
# Paste your MongoDB URI when prompted

vercel env add JWT_SECRET
# Paste your JWT secret when prompted

# Redeploy
vercel --prod
```

---

### 2. Check MongoDB Atlas Network Access

**Important:** Vercel uses dynamic IP addresses, so you need to allow all IPs:

1. Go to MongoDB Atlas
2. Click **Network Access**
3. Click **Add IP Address**
4. Click **Allow Access from Anywhere** (0.0.0.0/0)
5. Click **Confirm**

---

### 3. Check API Route Logs

**View Vercel Logs:**
1. Go to your Vercel project
2. Click **Deployments**
3. Click on the latest deployment
4. Click **Functions** tab
5. Look for errors in `/api/auth/signup`

Common errors:
- "MONGODB_URI is not defined" → Environment variables not set
- "MongoServerError: bad auth" → Wrong MongoDB credentials
- "Connection timeout" → IP not whitelisted in MongoDB Atlas

---

## Testing After Fix

### 1. Test Environment Variables
Create a test API route to verify:

**Create `app/api/test/route.ts`:**
```typescript
import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    mongodbConfigured: !!process.env.MONGODB_URI,
    jwtConfigured: !!process.env.JWT_SECRET,
    nodeEnv: process.env.NODE_ENV
  })
}
```

Visit: `https://your-app.vercel.app/api/test`

Should return:
```json
{
  "mongodbConfigured": true,
  "jwtConfigured": true,
  "nodeEnv": "production"
}
```

### 2. Test Signup
Try creating a new account on your Vercel deployment.

### 3. Check MongoDB
Go to MongoDB Atlas → Browse Collections → Check if user was created.

---

## Socket.IO Alternative for Vercel

Since Socket.IO doesn't work on Vercel, here are alternatives:

### Option 1: Polling (Simple, No Setup)
Messages refresh every few seconds automatically.

### Option 2: Pusher (Recommended)
1. Sign up at https://pusher.com (free tier: 100 connections)
2. Create a new app
3. Get your credentials
4. Add to Vercel environment variables:
   ```
   PUSHER_APP_ID=your-app-id
   PUSHER_KEY=your-key
   PUSHER_SECRET=your-secret
   PUSHER_CLUSTER=your-cluster
   ```

### Option 3: Supabase Realtime
1. Create project at https://supabase.com
2. Use Supabase Realtime for messaging
3. Free tier includes realtime features

---

## Common Vercel Deployment Issues

### Issue 1: "Internal Server Error" (500)
**Causes:**
- Missing environment variables
- MongoDB connection failed
- Code error in API route

**Fix:**
1. Check Vercel logs
2. Verify environment variables
3. Test MongoDB connection

### Issue 2: "Not Found" (404)
**Causes:**
- API route path incorrect
- File not deployed

**Fix:**
1. Check file structure
2. Verify API route exports
3. Redeploy

### Issue 3: "Bad Gateway" (502)
**Causes:**
- Function timeout (10s limit on free tier)
- Memory limit exceeded

**Fix:**
1. Optimize database queries
2. Add indexes to MongoDB
3. Upgrade Vercel plan if needed

---

## Vercel Configuration File

Create `vercel.json` in root:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "MONGODB_URI": "@mongodb-uri",
    "JWT_SECRET": "@jwt-secret"
  }
}
```

---

## Next Steps

1. ✅ Add environment variables to Vercel
2. ✅ Allow all IPs in MongoDB Atlas
3. ✅ Redeploy on Vercel
4. ✅ Test signup/login
5. ⚠️ Decide on Socket.IO alternative
6. ✅ Monitor Vercel logs for errors

---

## Need Immediate Fix?

**Quick 3-Step Fix:**

1. **Add Environment Variables:**
   - Go to Vercel → Settings → Environment Variables
   - Add `MONGODB_URI` and `JWT_SECRET`

2. **Allow All IPs in MongoDB:**
   - MongoDB Atlas → Network Access
   - Add IP: 0.0.0.0/0

3. **Redeploy:**
   - Vercel → Deployments → Redeploy

This should fix the 500 error immediately!

---

## Still Getting Errors?

Share the error from:
1. Vercel Function Logs (Deployments → Functions tab)
2. Browser Console (F12 → Console tab)
3. Network tab (F12 → Network → Click failed request → Response)

I'll help you debug further!
