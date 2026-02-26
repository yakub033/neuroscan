#b NeuroScan - PythonAnywhere Deployment Guide

## Easiest Deployment: SQLite + PythonAnywhere

PythonAnywhere is the easiest way to deploy this app - no database setup required!

---

## Step 1: Upload to GitHub

1. Create a GitHub account at https://github.com
2. Create a new repository (e.g., "neuroscan")
3. Upload all your files to the repository:
   - app.py
   - requirements.txt
   - index.html
   - dashboard.html
   - history.html
   - entereegvalues.html
   - login.html
   - register.html
   - style.css
   - script.js
   - eeg_detector_latest.pkl

---

## Step 2: Sign Up for PythonAnywhere

1. Go to https://www.pythonanywhere.com/
2. Click "Pricing & Signup" 
3. Choose **Beginner** account (FREE!)
4. Create account with username (remember this!)

---

## Step 3: Upload Files to PythonAnywhere

### Option A: From GitHub (Recommended)

1. Go to https://www.pythonanywhere.com/
2. Click "Dashboard"
3. Open a **Bash console**:
   - Click "New console" → "$ Bash"
4. Clone your GitHub repo:
   
```
bash
   cd ~/
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   
```
5. Your files will be in `~/YOUR_REPO/`

### Option B: Direct Upload

1. Go to "Files" tab
2. Click "Upload a file" 
3. Upload all your project files
4. Make sure to create a folder (e.g., "neuroscan")

---

## Step 4: Create Web App

1. Go to **Web** tab
2. Click "Add a new web app"
3. Select your domain (username.pythonanywhere.com)
4. Choose **Flask** as framework
5. Select Python version (choose 3.9 or 3.10)
6. Click Next - it will create a Flask app

---

## Step 5: Configure Your App

1. In the Web tab, find **WSGI configuration file** 
2. Click on it to edit
3. Replace the content with:

```
python
import sys
import os

# Add your project directory to the path
path = '/home/YOUR_USERNAME/YOUR_REPO'  # Change this!
if path not in sys.path:
    sys.path.insert(0, path)

# Change app.py to your actual filename
from app import app as application
```

4. Save the file

---

## Step 6: Install Dependencies

1. Go to **Consoles** tab
2. Click "Start a new console" → "$ Bash"
3. Install requirements:
```
bash
cd ~/
pip install --user -r requirements.txt
```

---

## Step 7: Upload the ML Model

1. Go to **Files** tab
2. Navigate to your app folder
3. Upload `eeg_detector_latest.pkl`

---

## Step 8: Reload Your App

1. Go to **Web** tab
2. Click the **Reload** button for your app
3. Visit: `https://YOUR_USERNAME.pythonanywhere.com`

---

## 🎉 Success!

Your app is now live at: `https://YOUR_USERNAME.pythonanywhere.com`

### Features:
- ✅ User Registration & Login
- ✅ EEG Analysis with ML model
- ✅ Dashboard with statistics
- ✅ History of all predictions
- ✅ SQLite database (automatically created)

---

## Important Notes:

### Database File
- Your database `neuroscan.db` will be created automatically
- It's stored in your home directory on PythonAnywhere
- Data persists between reloads

### Free Account Limits:
- Only one web app
- App goes to "sleep" after some inactivity
- Wakes up when you visit the URL (may take a few seconds)

### To Update Your App:
1. Upload changed files to GitHub
2. In PythonAnywhere Bash console:
   
```
bash
   cd ~/YOUR_REPO
   git pull
   
```
3. Click "Reload" in Web tab

---

## Troubleshooting:

### "Import Error" or "No module named..."
- Make sure dependencies are installed:
  
```
bash
  pip install --user flask flask-cors scikit-learn numpy xgboost pandas
  
```

### "File not found" errors
- Check your WSGI path is correct
- Make sure all files are uploaded

### App not loading
- Check the **Error log** in Web tab
- Click "Reload" button

---

## Quick Commands Reference:

```
bash
# Install requirements
pip install --user flask flask-cors scikit-learn numpy xgboost pandas

# Update from GitHub
git pull

# Check Python packages
pip list

# Test locally
python app.py
```

---

## That's It! 🚀

Your NeuroScan app is now deployed and accessible worldwide!
