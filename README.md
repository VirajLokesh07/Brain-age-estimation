# Brain Age Estimation Dashboard

A sophisticated web application that estimates brain age using clinical attributes through a rule-based inference engine. Features an animated health dashboard with glassmorphism design and real-time visualization.

## 🧠 Features

- **Rule-Based Brain Age Estimation**: Uses clinical attributes to calculate brain age
- **Animated Health Dashboard**: Modern glassmorphism UI with smooth animations
- **Real-time Validation**: Input validation for all clinical parameters
- **Dynamic Visualization**: Interactive charts showing age comparison
- **Explainable AI**: Detailed explanations of factors affecting brain age
- **Risk Categorization**: Color-coded risk assessment (Normal/Moderate/High)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## 📊 Clinical Attributes Used

- **Chronological Age** (baseline)
- **Gender** (mild adjustment factor)
- **Education Level** (protective factor)
- **MMSE Score** (cognitive function assessment)
- **MoCA Score** (cognitive function assessment)
- **Blood Pressure** (vascular health indicator)
- **Body Mass Index (BMI)** (metabolic health)
- **Blood Glucose Level** (metabolic health)
- **History of Neurological Disorders** (significant risk factor)
- **Physical Activity Level** (protective factor)

## 🏗️ Architecture

### Backend (Flask)
- **Rule-based inference engine** in `model.py`
- **RESTful API** endpoint at `/predict`
- **Input validation** and error handling
- **Prediction logging** for analysis

### Frontend (HTML/CSS/JS)
- **Glassmorphism design** with blur effects
- **Animated progress bars** and transitions
- **Interactive charts** using Chart.js
- **Real-time form validation**
- **Responsive grid layout**

## 🚀 Quick Start

### Prerequisites
- Python 3.7+
- pip package manager

### Installation

1. **Clone or download the project**
   ```bash
   cd brain-age-app
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open in browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
brain-age-app/
│
├── app.py                 # Flask application and API endpoints
├── model.py              # Rule-based brain age estimation logic
├── requirements.txt       # Python dependencies
├── README.md             # This file
│
├── templates/
│   └── index.html        # Main dashboard HTML
│
└── static/
    ├── css/
    │   └── style.css     # Glassmorphism styling and animations
    └── js/
        └── app.js        # Frontend JavaScript logic
```

## 🔧 How It Works

### Brain Age Calculation Formula
```
Brain Age = Chronological Age + Risk Adjustments - Protective Adjustments
```

### Risk Factors (increase brain age)
- Low MMSE score (<24): +5 years
- Low MoCA score (<26): +4 years
- Low education: +2 years
- High BMI (≥30): +3 years
- High blood pressure: +3 years
- High glucose (>140): +3 years
- Neurological disorders: +6 years
- Low physical activity: +3 years
- Male gender: +1 year

### Protective Factors (decrease brain age)
- High education: -2 years
- High physical activity: -3 years

### Risk Categorization
- **High Risk**: Brain age > chronological age + 5 years
- **Moderate Risk**: Brain age > chronological age + 2 years
- **Normal**: Within ±2 years of chronological age
- **Excellent**: Brain age < chronological age - 2 years

## 🎨 UI Features

### Input Form
- **Real-time validation** with error messages
- **Responsive grid layout** for optimal viewing
- **Smooth animations** and transitions
- **Keyboard shortcuts** (Ctrl+Enter to submit)

### Results Display
- **Animated age counters** with smooth transitions
- **Color-coded risk indicators** (Green/Amber/Red)
- **Progress bar visualization** of risk level
- **Detailed explanations** of contributing factors

### Visualization
- **Interactive bar chart** comparing chronological vs brain age
- **Dynamic color coding** based on risk level
- **Smooth animations** and hover effects

## 📡 API Endpoints

### POST /predict
Estimates brain age based on clinical data.

**Request Body:**
```json
{
  "age": 45,
  "gender": "male",
  "education": "high",
  "mmse": 26,
  "moca": 25,
  "bp": "high",
  "bmi": 29,
  "glucose": 150,
  "neuro_history": "no",
  "activity": "low"
}
```

**Response:**
```json
{
  "brain_age": 52,
  "chronological_age": 45,
  "age_difference": 7,
  "risk": "High Risk",
  "risk_color": "#ef4444",
  "reasons": [
    "Low MMSE score (<24) increased brain age by 5 years",
    "High blood pressure increased brain age by 3 years"
  ],
  "explanation": "Detailed explanation of results..."
}
```

### GET /predictions
Returns logged predictions for analysis (last 100 entries).

### GET /health
Health check endpoint.

## 🔒 Input Validation

The application includes comprehensive validation:

- **MMSE/MoCA scores**: Must be between 0-30
- **BMI**: Should be realistic (10-50)
- **Age**: Should be realistic (0-120)
- **Glucose**: Should be within reasonable range (50-400)
- **Required fields**: All fields are mandatory

## 🚀 Future Enhancements

### Machine Learning Integration
- Replace rule-based system with ML models (XGBoost, Neural Networks)
- Add SHAP explainability for ML models
- Integrate MRI data for hybrid models

### Advanced Features
- User profiles and history tracking
- Comparative analytics across populations
- Export functionality for results
- Multi-language support
- Integration with electronic health records

### Data Analysis
- Statistical analysis of prediction patterns
- Population health insights
- Longitudinal tracking capabilities

## 🛠️ Development

### Running in Development Mode
```bash
python app.py
```

The app runs in debug mode by default with auto-reload enabled.

### Customization
- Modify risk factors in `model.py`
- Adjust styling in `static/css/style.css`
- Extend frontend functionality in `static/js/app.js`

## 📄 License

This project is provided for educational and research purposes. The brain age estimation algorithm is based on established clinical research and should not be used for actual medical diagnosis without proper validation.

## ⚠️ Medical Disclaimer

This application is for educational and research purposes only. It should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified healthcare providers with any questions regarding medical conditions.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests to improve the application.

## 📞 Support

For questions or support regarding this application, please refer to the documentation or create an issue in the project repository.
