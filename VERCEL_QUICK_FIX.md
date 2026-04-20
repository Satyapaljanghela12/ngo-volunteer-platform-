# 🚨 Quick Fix for Vercel Deployment

## Your Current Error: "Internal Server Error" (500)

This is happening because:
1. ❌ Environment variables are not set in Vercel
2. ❌ Custom server (server.js) doesn't work on Vercel

## ✅ 3-Step Fix (5 Minutes)

### Step 1: Add Environment Variables to Vercel

1. Go to https://vercel.com/dashboard
2. Click on your project
3. Go to **Settings** → **Environment Variables**
4. Add these two variables:

**Variable 1:**
```
Name: MONGODB_URI
Value: mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
Environments: ✅ Production ✅ Preview ✅ Development
```

**Variable 2:**
```
Name: JWT_SECRET
Value: your-super-secret-jwt-key-change-this-in-production
Environments: ✅ Production ✅ Preview ✅ Development
```

5. Click **Save** for each

### Step 2: Allow Vercel IPs in MongoDB Atlas

1. Go to https://cloud.mongodb.com
2. Click **Network Access** (left sidebar)
3. Click **Add IP Address**
4. Click **Allow Access from Anywhere**
5. Enter: `0.0.0.0/0`
6. Click **Confirm**

### Step 3: Push Updated Code & Redeploy

I've updated your `package.json` to work with Vercel. Now:

```bash
# Commit the changes
git add package.json
git commit -m "Fix: Update package.json for Vercel deployment"
git push
```

Vercel will automatically redeploy!

---

## ⚠️ Important Note About Socket.IO

Socket.IO (real-time chat) won't work on Vercel because Vercel uses serverless functions.

**Your options:**

### Option A: Disable Real-time Features (Quick)
The app will work, but messages won't be instant. Users need to refresh to see new messages.

### Option B: Deploy Socket.IO Separately (Recommended)
Deploy the Socket.IO server on Railway.app or Render.com (both have free tiers).

### Option C: Use Alternative Service
Replace Socket.IO with Pusher or Supabase Realtime.

**For now, let's get the app working first. We can add real-time features later.**

---

## 🧪 Test After Deployment

1. Wait for Vercel to finish deploying (2-3 minutes)
2. Go to your Vercel URL
3. Try to sign up with a new account
4. If it works, you'll be redirected to the dashboard!

---

## 🔍 If Still Not Working

### Check Vercel Logs:
1. Go to Vercel Dashboard
2. Click **Deployments**
3. Click on the latest deployment
4. Click **Functions** tab
5. Look for `/api/auth/signup` errors

### Common Errors:

**"MONGODB_URI is not defined"**
→ Environment variables not saved. Go back to Step 1.

**"MongoServerError: bad auth"**
→ Wrong MongoDB password. Check your MongoDB Atlas credentials.

**"Connection timeout"**
→ IP not whitelisted. Go back to Step 2.

---

## 📊 Verify Environment Variables

Create this test file to check if variables are loaded:

**app/api/env-test/route.ts:**
```typescript
import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    mongodbConfigured: !!process.env.MONGODB_URI,
    jwtConfigured: !!process.env.JWT_SECRET,
    mongodbPreview: process.env.MONGODB_URI?.substring(0, 20) + '...',
  })
}
```

Visit: `https://your-app.vercel.app/api/env-test`

Should show:
```json
{
  "mongodbConfigured": true,
  "jwtConfigured": true,
  "mongodbPreview": "mongodb+srv://impact..."
}
```

---

## 🎯 Summary

1. ✅ Add `MONGODB_URI` and `JWT_SECRET` to Vercel
2. ✅ Allow 0.0.0.0/0 in MongoDB Atlas Network Access
3. ✅ Push updated `package.json` to GitHub
4. ✅ Wait for Vercel to redeploy
5. ✅ Test signup/login

**This should fix the 500 error!**

---

## 💬 Socket.IO Solution (Later)

Once the app is working, we can add real-time chat by:

1. **Deploy Socket.IO server separately** on Railway.app
2. **Update socket.ts** to connect to the Railway URL
3. **Keep everything else the same**

But let's get the basic app working first!

---

## Need Help?

If you're still getting errors after following these steps, share:
1. Screenshot of Vercel environment variables page
2. Screenshot of MongoDB Atlas Network Access page
3. Error message from Vercel Functions logs

I'll help you debug!
