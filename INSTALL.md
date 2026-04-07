# NEUROSCAN Installation Guide

## 🚀 Quick Start (Windows)

### Method 1: Double-Click Installation (Recommended)
1. **Double-click `SETUP.bat`** - Automatically installs everything
2. **Double-click `RUN_NEUROSCAN.bat`** - Starts the application
3. Open **http://localhost:5000** in your browser

### Method 2: Manual Installation
1. Install Python 3.7+ from https://python.org
2. Open Command Prompt in the NEUROSCAN folder
3. Run: `python -m venv venv`
4. Run: `venv\Scripts\activate`
5. Run: `pip install -r requirements.txt`
6. Run: `python app.py`

---

## 📋 System Requirements

### Required:
- **Python 3.7 or higher**
- **Windows 7 or higher**
- **4GB RAM minimum**
- **500MB free disk space**

### Recommended:
- **Python 3.9+**
- **8GB RAM**
- **Modern web browser** (Chrome, Firefox, Edge)

---

## 🔧 Setup Files Description

### `SETUP.bat`
- **Purpose**: Complete automated setup
- **Actions**:
  - Checks Python installation and version
  - Creates virtual environment
  - Installs all required packages
  - Tests the application
  - Starts NEUROSCAN automatically

### `RUN_NEUROSCAN.bat`
- **Purpose**: Quick application launcher
- **Actions**:
  - Activates virtual environment
  - Starts the Flask application
  - Displays server information

---

## 🛠️ Troubleshooting

### "Python is not installed"
1. Download Python from https://python.org
2. During installation, check **"Add Python to PATH"**
3. Restart your computer
4. Run `SETUP.bat` again

### "Virtual environment creation failed"
1. Make sure you have administrator privileges
2. Check if your antivirus is blocking the setup
3. Try running Command Prompt as Administrator
4. Run: `python -m venv venv --clear`

### "Failed to install requirements"
1. Check your internet connection
2. Try: `pip install --upgrade pip`
3. Run: `pip install -r requirements.txt --no-cache-dir`

### "Application won't start"
1. Check if port 5000 is available
2. Try: `python app.py --port 5001`
3. Check firewall settings
4. Run: `netstat -ano | findstr :5000` to see what's using the port

---

## 🌐 Accessing NEUROSCAN

Once started, NEUROSCAN will be available at:
- **Main URL**: http://localhost:5000
- **Splash Screen**: http://localhost:5000/splash
- **Dashboard**: http://localhost:5000/dashboard
- **Analysis**: http://localhost:5000/input
- **Results**: http://localhost:5000/results
- **History**: http://localhost:5000/history

---

## 📱 Browser Compatibility

NEUROSCAN works best with modern browsers:
- ✅ **Chrome 80+**
- ✅ **Firefox 75+**
- ✅ **Edge 80+**
- ✅ **Safari 13+**
- ⚠️ **Internet Explorer** (Not supported)

---

## 🔒 Security Notes

- NEUROSCAN runs locally on your machine only
- No data is sent to external servers
- All patient data is stored in browser local storage
- Virtual environment isolates dependencies
- Recommended for clinical demonstration purposes only

---

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Ensure Python 3.7+ is properly installed
3. Verify all files are present in the NEUROSCAN folder
4. Try running setup from Command Prompt for detailed error messages

---

## 🗂️ File Structure (After Setup)

```
NEUROSCAN/
├── SETUP.bat              # Automated setup script
├── RUN_NEUROSCAN.bat      # Application launcher
├── app.py                 # Main Flask application
├── model.py               # Brain age estimation logic
├── requirements.txt        # Python dependencies
├── examples.md            # Sample calculations
├── venv/                  # Virtual environment (created by setup)
├── templates/             # HTML templates
│   ├── splash.html
│   ├── dashboard.html
│   ├── input.html
│   ├── results.html
│   └── history.html
└── static/                # Static files
    ├── css/
    ├── js/
    └── animations/
```

---

**⚡ Double-click SETUP.bat to install, then double-click RUN_NEUROSCAN.bat to start!**
