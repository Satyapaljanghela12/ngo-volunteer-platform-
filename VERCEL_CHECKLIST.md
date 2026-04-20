# Vercel Deployment Checklist ✅

## Current Status: ❌ Getting 500 Error

## Fix Steps:

### 1. Environment Variables in Vercel
- [ ] Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- [ ] Add `MONGODB_URI` with value: `mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`
- [ ] Add `JWT_SECRET` with value: `your-super-secret-jwt-key-change-this-in-production`
- [ ] Select all environments (Production, Preview, Development)
- [ ] Click Save

### 2. MongoDB Atlas Network Access
- [ ] Go to MongoDB Atlas → Network Access
- [ ] Click "Add IP Address"
- [ ] Click "Allow Access from Anywhere"
- [ ] Enter: `0.0.0.0/0`
- [ ] Click Confirm

### 3. Update Code
- [ ] `package.json` updated (already done)
- [ ] Commit changes: `git add package.json`
- [ ] Commit: `git commit -m "Fix: Update for Vercel deployment"`
- [ ] Push: `git push`

### 4. Redeploy
- [ ] Vercel will auto-deploy from GitHub
- [ ] Or manually: Vercel Dashboard → Deployments → Redeploy

### 5. Test
- [ ] Wait for deployment to complete (2-3 minutes)
- [ ] Visit your Vercel URL
- [ ] Try to sign up
- [ ] Check if it works!

---

## Verification Steps:

### Check Environment Variables Loaded:
Visit: `https://your-app.vercel.app/api/env-test`

Should return:
```json
{
  "mongodbConfigured": true,
  "jwtConfigured": true
}
```

### Check Signup Works:
1. Go to `/signup`
2. Fill in the form
3. Click Sign Up
4. Should redirect to dashboard (no error)

### Check MongoDB:
1. Go to MongoDB Atlas
2. Browse Collections
3. Check `users` collection
4. Should see your new user

---

## If Still Not Working:

### Check Vercel Logs:
1. Vercel Dashboard → Deployments
2. Click latest deployment
3. Click "Functions" tab
4. Look for errors in `/api/auth/signup`

### Common Issues:

| Error | Cause | Fix |
|-------|-------|-----|
| "MONGODB_URI is not defined" | Env vars not set | Add in Vercel settings |
| "MongoServerError: bad auth" | Wrong password | Check MongoDB credentials |
| "Connection timeout" | IP not whitelisted | Add 0.0.0.0/0 to Network Access |
| "Cannot find module" | Build failed | Check build logs |

---

## Socket.IO Note:

⚠️ Real-time chat won't work on Vercel (serverless limitation)

**Options:**
1. **Disable for now** - App works without real-time
2. **Deploy Socket.IO separately** - Use Railway.app or Render.com
3. **Use alternative** - Pusher, Supabase Realtime, or Ably

**Recommendation:** Get the app working first, add real-time later.

---

## Success Indicators:

✅ No errors in Vercel logs
✅ Signup creates user in MongoDB
✅ Login works
✅ Dashboard loads
✅ Can post opportunities
✅ Can apply to opportunities

---

## Timeline:

- **Step 1-2**: 2 minutes (add env vars, whitelist IP)
- **Step 3**: 1 minute (push code)
- **Step 4**: 2-3 minutes (Vercel deployment)
- **Step 5**: 1 minute (testing)

**Total: ~7 minutes to fix!**

---

## After It's Working:

1. ✅ Test all features
2. ✅ Share the link
3. ⚠️ Plan Socket.IO solution
4. ✅ Monitor for errors
5. ✅ Add custom domain (optional)

---

## Quick Reference:

**Vercel Dashboard:**
https://vercel.com/dashboard

**MongoDB Atlas:**
https://cloud.mongodb.com

**Your Environment Variables:**
```
MONGODB_URI=mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

---

Good luck! Follow the steps in order and it should work! 🚀
