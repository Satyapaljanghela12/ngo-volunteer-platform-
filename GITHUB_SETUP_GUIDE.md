# GitHub Setup Guide

This guide will help you push your Volunteer-NGO Connect platform to GitHub.

## 📋 Prerequisites

- Git installed on your computer
- GitHub account created
- Your project files ready

## 🚀 Step-by-Step Instructions

### Step 1: Initialize Git Repository

Open your terminal in the project root directory and run:

```bash
git init
```

This creates a new Git repository in your project.

### Step 2: Check What Will Be Committed

```bash
git status
```

This shows all files that will be tracked. Make sure `.env.local` is NOT listed (it should be ignored by `.gitignore`).

### Step 3: Add All Files

```bash
git add .
```

This stages all files for commit (except those in `.gitignore`).

### Step 4: Create Your First Commit

```bash
git commit -m "Initial commit: Volunteer-NGO Connect Platform"
```

### Step 5: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `volunteer-ngo-connect` (or your preferred name)
   - **Description**: "A platform connecting volunteers with NGOs for meaningful community service"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Step 6: Connect Local Repository to GitHub

GitHub will show you commands. Use these (replace `yourusername` with your GitHub username):

```bash
git remote add origin https://github.com/yourusername/volunteer-ngo-connect.git
git branch -M main
git push -u origin main
```

**Alternative with SSH (if you have SSH keys set up):**
```bash
git remote add origin git@github.com:yourusername/volunteer-ngo-connect.git
git branch -M main
git push -u origin main
```

### Step 7: Verify Upload

1. Refresh your GitHub repository page
2. You should see all your files uploaded
3. Verify that `.env.local` is NOT visible (it should be ignored)

---

## 🔒 Security Checklist

Before pushing to GitHub, verify:

- [ ] `.env.local` is in `.gitignore`
- [ ] `.env.local` is NOT visible in `git status`
- [ ] `.env.example` exists (without real credentials)
- [ ] MongoDB credentials are not hardcoded anywhere
- [ ] JWT secret is not hardcoded anywhere

---

## 📝 Future Updates

After the initial push, use these commands for updates:

### Check Status
```bash
git status
```

### Add Changes
```bash
# Add specific files
git add filename.js

# Or add all changes
git add .
```

### Commit Changes
```bash
git commit -m "Description of changes"
```

### Push to GitHub
```bash
git push
```

---

## 🌿 Working with Branches

### Create a New Branch
```bash
git checkout -b feature/new-feature-name
```

### Switch Between Branches
```bash
git checkout main
git checkout feature/new-feature-name
```

### Push Branch to GitHub
```bash
git push -u origin feature/new-feature-name
```

### Merge Branch to Main
```bash
git checkout main
git merge feature/new-feature-name
git push
```

---

## 🔄 Cloning Your Repository

To clone your repository on another computer:

```bash
git clone https://github.com/yourusername/volunteer-ngo-connect.git
cd volunteer-ngo-connect
npm install
cp .env.example .env.local
# Edit .env.local with your credentials
npm run dev
```

---

## 🐛 Common Issues

### Issue 1: "Permission denied (publickey)"
**Solution**: Use HTTPS instead of SSH, or set up SSH keys:
```bash
git remote set-url origin https://github.com/yourusername/volunteer-ngo-connect.git
```

### Issue 2: ".env.local is being tracked"
**Solution**: Remove it from Git:
```bash
git rm --cached .env.local
git commit -m "Remove .env.local from tracking"
git push
```

### Issue 3: "Repository already exists"
**Solution**: Use a different repository name or delete the existing one on GitHub.

### Issue 4: "Failed to push"
**Solution**: Pull first, then push:
```bash
git pull origin main --rebase
git push
```

---

## 📊 Useful Git Commands

### View Commit History
```bash
git log
git log --oneline
```

### Undo Last Commit (keep changes)
```bash
git reset --soft HEAD~1
```

### Discard All Local Changes
```bash
git reset --hard HEAD
```

### View Differences
```bash
git diff
git diff filename.js
```

### Remove File from Git (keep locally)
```bash
git rm --cached filename
```

---

## 🎯 Best Practices

1. **Commit Often**: Make small, focused commits
2. **Write Clear Messages**: Describe what and why, not how
3. **Use Branches**: Create branches for new features
4. **Pull Before Push**: Always pull latest changes before pushing
5. **Review Before Commit**: Use `git status` and `git diff`
6. **Never Commit Secrets**: Keep credentials in `.env.local`

---

## 📚 Git Commit Message Convention

Use clear, descriptive commit messages:

```bash
# Good examples
git commit -m "Add real-time messaging feature"
git commit -m "Fix application status update bug"
git commit -m "Update README with installation instructions"
git commit -m "Remove dummy data from analytics dashboard"

# Bad examples
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

### Commit Message Format
```
<type>: <subject>

<body (optional)>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```bash
git commit -m "feat: Add volunteer application filtering"
git commit -m "fix: Resolve MongoDB connection timeout issue"
git commit -m "docs: Update API documentation"
git commit -m "refactor: Clean up authentication logic"
```

---

## 🚀 Next Steps

After pushing to GitHub:

1. **Add a LICENSE file** (MIT, Apache, etc.)
2. **Add screenshots** to the README
3. **Set up GitHub Actions** for CI/CD (optional)
4. **Enable GitHub Pages** for documentation (optional)
5. **Add topics/tags** to your repository for discoverability
6. **Write a CONTRIBUTING.md** if you want contributors

---

## 🎉 Success!

Your project is now on GitHub! Share the link:
```
https://github.com/yourusername/volunteer-ngo-connect
```

---

## 📞 Need Help?

- [GitHub Documentation](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Learning Lab](https://lab.github.com)
