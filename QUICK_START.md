# Quick Start - Push to GitHub

## 🚀 Fast Track (Copy & Paste)

### 1. Initialize Git
```bash
git init
```

### 2. Add All Files
```bash
git add .
```

### 3. First Commit
```bash
git commit -m "Initial commit: Volunteer-NGO Connect Platform"
```

### 4. Create Repository on GitHub
Go to: https://github.com/new
- Name: `volunteer-ngo-connect`
- Don't initialize with README
- Click "Create repository"

### 5. Connect and Push
Replace `yourusername` with your GitHub username:

```bash
git remote add origin https://github.com/yourusername/volunteer-ngo-connect.git
git branch -M main
git push -u origin main
```

## ✅ Verify

Check that `.env.local` is NOT on GitHub:
```bash
git status
```

If `.env.local` appears, it means `.gitignore` isn't working. Run:
```bash
git rm --cached .env.local
git commit -m "Remove .env.local from tracking"
git push
```

## 🎉 Done!

Your project is now on GitHub at:
```
https://github.com/yourusername/volunteer-ngo-connect
```

---

## 📝 Future Updates

```bash
git add .
git commit -m "Your update message"
git push
```

---

## 🔒 Security Check

Before pushing, ensure:
- ✅ `.gitignore` file exists
- ✅ `.env.local` is in `.gitignore`
- ✅ `.env.example` exists (without real credentials)
- ✅ No MongoDB URI in code
- ✅ No JWT secret in code

---

## 🆘 Quick Fixes

### Forgot to add .gitignore?
```bash
# Create .gitignore first, then:
git rm -r --cached .
git add .
git commit -m "Add .gitignore"
git push
```

### Need to undo last commit?
```bash
git reset --soft HEAD~1
```

### Accidentally committed .env.local?
```bash
git rm --cached .env.local
git commit -m "Remove .env.local"
git push
```

---

For detailed instructions, see `GITHUB_SETUP_GUIDE.md`
