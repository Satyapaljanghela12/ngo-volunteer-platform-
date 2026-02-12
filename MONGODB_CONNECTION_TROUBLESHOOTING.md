# MongoDB Connection Troubleshooting Guide

## Issue Fixed
The main issue was the special character `#` in your password that wasn't URL-encoded.

## What Was Changed
**Before:**
```
MONGODB_URI=mongodb+srv://impactlinkAdmin:satyapal#123@cluster0.sxa1ylu.mongodb.net/?appName=Cluster0
```

**After:**
```
MONGODB_URI=mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

## Key Changes:
1. `#` → `%23` (URL-encoded)
2. Added `retryWrites=true&w=majority` for better connection reliability

---

## URL Encoding for Special Characters

If your MongoDB password contains special characters, they must be URL-encoded:

| Character | URL Encoded |
|-----------|-------------|
| `#`       | `%23`       |
| `@`       | `%40`       |
| `:`       | `%3A`       |
| `/`       | `%2F`       |
| `?`       | `%3F`       |
| `&`       | `%26`       |
| `=`       | `%3D`       |
| `+`       | `%2B`       |
| `%`       | `%25`       |
| ` ` (space) | `%20`     |

**Example:**
- Password: `myP@ss#word!`
- Encoded: `myP%40ss%23word!`

---

## Steps to Verify Connection

### 1. Restart the Development Server
After changing `.env.local`, you MUST restart the server:

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### 2. Check MongoDB Atlas Settings

**Whitelist Your IP Address:**
1. Go to MongoDB Atlas Dashboard
2. Click "Network Access" in the left sidebar
3. Click "Add IP Address"
4. Either:
   - Click "Allow Access from Anywhere" (0.0.0.0/0) for development
   - Or add your specific IP address

**Check Database User:**
1. Go to "Database Access" in the left sidebar
2. Verify user `impactlinkAdmin` exists
3. Verify it has "Read and write to any database" permissions

### 3. Test Connection

Create a test file to verify the connection:

**test-connection.js:**
```javascript
const { MongoClient } = require('mongodb')

const uri = "mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

async function testConnection() {
  const client = new MongoClient(uri)
  
  try {
    await client.connect()
    console.log("✅ Connected successfully to MongoDB!")
    
    const db = client.db('volunteer-ngo-connect')
    const collections = await db.listCollections().toArray()
    console.log("📁 Collections:", collections.map(c => c.name))
    
  } catch (error) {
    console.error("❌ Connection failed:", error.message)
  } finally {
    await client.close()
  }
}

testConnection()
```

Run it:
```bash
node test-connection.js
```

### 4. Check Browser Console

Open your browser's developer console (F12) and check for errors:
- Network tab: Look for failed API requests
- Console tab: Look for MongoDB connection errors

### 5. Check Server Logs

Look at your terminal where `npm run dev` is running for error messages like:
- "MongoServerError: bad auth"
- "MongoNetworkError: connection timeout"
- "Invalid/Missing environment variable"

---

## Common Issues and Solutions

### Issue 1: "Bad auth" Error
**Cause:** Wrong username or password
**Solution:** 
- Verify credentials in MongoDB Atlas
- Ensure password is URL-encoded
- Check for typos

### Issue 2: "Connection timeout"
**Cause:** IP address not whitelisted
**Solution:**
- Add your IP to Network Access in MongoDB Atlas
- Or allow access from anywhere (0.0.0.0/0)

### Issue 3: "Invalid/Missing environment variable"
**Cause:** `.env.local` not loaded
**Solution:**
- Restart the development server
- Ensure file is named exactly `.env.local` (not `.env` or `.env.development`)
- Check file is in the root directory (same level as `package.json`)

### Issue 4: Changes not taking effect
**Cause:** Server not restarted after `.env.local` change
**Solution:**
- Stop server (Ctrl+C)
- Restart with `npm run dev`
- Environment variables are only loaded on server start

### Issue 5: "Database not found"
**Cause:** Database name doesn't exist
**Solution:**
- MongoDB will auto-create the database on first write
- Try creating a user through signup to initialize the database

---

## Verify Your Setup

### 1. Check Environment Variable is Loaded
Add this to any API route temporarily:

```typescript
console.log('MongoDB URI:', process.env.MONGODB_URI ? 'Loaded ✅' : 'Missing ❌')
```

### 2. Test API Endpoint
Try accessing: `http://localhost:3000/api/opportunities`

If you see an error, check the terminal for MongoDB connection errors.

### 3. Test Signup
Try creating a new user:
1. Go to `/signup`
2. Fill in the form
3. Submit
4. Check terminal for errors
5. Check MongoDB Atlas to see if user was created

---

## MongoDB Atlas Dashboard Checklist

✅ **Network Access:**
- [ ] Your IP address is whitelisted
- [ ] Or "Allow access from anywhere" is enabled

✅ **Database Access:**
- [ ] User `impactlinkAdmin` exists
- [ ] Password is correct: `satyapal#123`
- [ ] User has "Read and write to any database" role

✅ **Database:**
- [ ] Cluster is running (not paused)
- [ ] Cluster name is `Cluster0`
- [ ] Connection string is correct

---

## Updated Connection String Format

Your connection string should follow this format:

```
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority&appName=<appName>
```

**Your connection string:**
```
mongodb+srv://impactlinkAdmin:satyapal%23123@cluster0.sxa1ylu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

**Breakdown:**
- Protocol: `mongodb+srv://`
- Username: `impactlinkAdmin`
- Password: `satyapal%23123` (URL-encoded)
- Cluster: `cluster0.sxa1ylu.mongodb.net`
- Options: `?retryWrites=true&w=majority&appName=Cluster0`

---

## Next Steps

1. ✅ **Updated `.env.local`** with URL-encoded password
2. 🔄 **Restart your development server**
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```
3. 🌐 **Check MongoDB Atlas** - Verify IP whitelist and user permissions
4. 🧪 **Test the connection** - Try signing up or logging in
5. 📊 **Check the data** - Go to MongoDB Atlas → Browse Collections

---

## Still Not Working?

If you're still having issues, check:

1. **Is the server running?**
   - Look for "Ready on http://localhost:3000" in terminal

2. **Are there any error messages?**
   - Check terminal output
   - Check browser console (F12)

3. **Is MongoDB Atlas accessible?**
   - Try logging into MongoDB Atlas dashboard
   - Check if cluster is active (not paused)

4. **Is the database name correct?**
   - The app uses database name: `volunteer-ngo-connect`
   - Check in your API routes: `db.db('volunteer-ngo-connect')`

5. **Try a fresh start:**
   ```bash
   # Stop server
   # Delete node_modules and .next
   rm -rf node_modules .next
   # Reinstall
   npm install
   # Restart
   npm run dev
   ```

---

## Success Indicators

You'll know it's working when:
- ✅ No MongoDB errors in terminal
- ✅ Signup creates a user in MongoDB Atlas
- ✅ Login works with created credentials
- ✅ Dashboard loads without errors
- ✅ You can see data in MongoDB Atlas → Browse Collections

---

## Need More Help?

If you're still stuck, provide:
1. Error message from terminal
2. Error message from browser console
3. Screenshot of MongoDB Atlas Network Access settings
4. Screenshot of MongoDB Atlas Database Access settings
