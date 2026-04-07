# 🚀 NEUROSCAN Quick Start Guide

## 🖥️ For Windows Users (Double-Click Setup)

### 🎯 Method 1: Complete Automatic Setup
1. **Double-click `SETUP.bat`** - Installs everything automatically
   - ✅ Checks Python installation
   - ✅ Downloads Python if not installed
   - ✅ Installs Python automatically
   - ✅ Creates virtual environment
   - ✅ Installs all required packages
   - ✅ Tests the application
   - ✅ Starts NEUROSCAN

2. **Double-click `RUN_NEUROSCAN.bat`** - Quick launcher for future use

### 📋 What the Setup Does Automatically:
- **Python Detection**: Checks if Python 3.7+ is installed
- **Auto-Installation**: Downloads and installs Python 3.11.9 if missing
- **PATH Setup**: Automatically adds Python to system PATH
- **Virtual Environment**: Creates isolated Python environment
- **Dependencies**: Installs Flask, Chart.js, and all required packages
- **Verification**: Tests that everything works correctly
- **Launch**: Starts the application automatically

### 🔧 If Setup Fails:
1. **Check Internet Connection**: Required for Python download
2. **Run as Administrator**: Right-click SETUP.bat → "Run as administrator"
3. **Manual Python Install**: Download from https://python.org
4. **Firewall**: Allow Python installer through Windows Firewall

---

## 🐧 For Linux/macOS Users

### Terminal Setup:
```bash
# Make setup script executable
chmod +x setup.sh

# Run complete setup
./setup.sh

# For future use:
./run_neuroscan.sh
```

---

## 🌐 Accessing NEUROSCAN

Once running, open any web browser and go to:
- **Main Application**: http://localhost:5000
- **Direct Pages**:
  - Splash: http://localhost:5000/splash
  - Dashboard: http://localhost:5000/dashboard
  - Input: http://localhost:5000/input
  - Results: http://localhost:5000/results
  - History: http://localhost:5000/history

---

## 📱 Browser Requirements

NEUROSCAN works with all modern browsers:
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Edge 80+
- ✅ Safari 13+
- ❌ Internet Explorer (Not supported)

---

## 🔍 Troubleshooting

### "Python Installation Failed"
- Check internet connection
- Run SETUP.bat as Administrator
- Download Python manually from python.org

### "Port 5000 Already in Use"
- Close other applications using port 5000
- Or edit app.py to use a different port

### "Virtual Environment Failed"
- Run Command Prompt as Administrator
- Try: `python -m venv venv --clear`

---

## 📁 File Structure (After Setup)

```
NEUROSCAN/
├── SETUP.bat              # Windows automatic setup
├── RUN_NEUROSCAN.bat      # Windows quick launcher
├── setup.sh               # Linux/macOS setup script
├── run_neuroscan.sh       # Linux/macOS launcher
├── app.py                 # Main application
├── model.py               # Brain age logic
├── requirements.txt        # Dependencies
├── examples.md            # Sample calculations
├── QUICK_START.md         # This guide
├── INSTALL.md             # Detailed installation guide
├── venv/                  # Virtual environment (auto-created)
├── templates/             # HTML pages
└── static/                # CSS, JS, animations
```

---

## ⚡ Super Quick Start

**Windows Users:**
1. Double-click `SETUP.bat`
2. Wait for setup to complete
3. Double-click `RUN_NEUROSCAN.bat` for future use
4. Open http://localhost:5000

**That's it! No technical knowledge required! 🎉**

---

## 🛡️ Security & Privacy

- ✅ Runs locally on your machine only
- ✅ No data sent to external servers
- ✅ Patient data stored in browser only
- ✅ Virtual environment isolates dependencies
- ✅ Safe for clinical demonstration purposes

---

## 📞 Need Help?

1. Check the troubleshooting section above
2. Ensure you have administrator privileges
3. Verify all files are present in the NEUROSCAN folder
4. Try running setup from Command Prompt for detailed errors

---

**🎯 Double-click SETUP.bat and you're ready to go!**
