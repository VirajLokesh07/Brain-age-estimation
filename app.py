from flask import Flask, request, jsonify, render_template
from model import estimate_brain_age
import json
from datetime import datetime

app = Flask(__name__)

# Store predictions for analysis (in production, use a database)
predictions_log = []

@app.route('/')
def index():
    """Redirect to splash screen"""
    return render_template('splash.html')

@app.route('/splash')
def splash_page():
    """Serve the splash screen"""
    return render_template('splash.html')

@app.route('/dashboard')
def dashboard_page():
    """Serve the main dashboard"""
    return render_template('dashboard.html')

@app.route('/input')
def input_page():
    """Serve the input page"""
    return render_template('input.html')

@app.route('/results')
def results_page():
    """Serve the results page"""
    return render_template('results.html')

@app.route('/history')
def history_page():
    """Serve the history page"""
    return render_template('history.html')

@app.route('/predict', methods=['POST'])
def predict():
    """Brain age prediction endpoint"""
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['age', 'gender', 'education', 'mmse', 'moca', 
                          'bp', 'bmi', 'glucose', 'neuro_history', 'activity']
        
        missing_fields = [field for field in required_fields if field not in data]
        if missing_fields:
            return jsonify({
                'error': f'Missing required fields: {", ".join(missing_fields)}'
            }), 400
        
        # Get brain age estimation
        result = estimate_brain_age(data)
        
        if not result['valid']:
            return jsonify({
                'error': 'Validation failed',
                'validation_errors': result['validation_errors']
            }), 400
        
        brain_age = result['brain_age']
        reasons = result['reasons']
        
        # Risk categorization
        age_difference = brain_age - data['age']
        if age_difference > 5:
            risk = "High Risk"
            risk_color = "#ef4444"  # red
        elif age_difference > 2:
            risk = "Moderate Risk"
            risk_color = "#f59e0b"  # amber
        elif age_difference < -2:
            risk = "Excellent"
            risk_color = "#10b981"  # green
        else:
            risk = "Normal"
            risk_color = "#3b82f6"  # blue
        
        # Log prediction for analysis
        log_entry = {
            'timestamp': datetime.now().isoformat(),
            'input_data': data,
            'brain_age': brain_age,
            'chronological_age': data['age'],
            'age_difference': age_difference,
            'risk_category': risk,
            'reasons': reasons
        }
        predictions_log.append(log_entry)
        
        return jsonify({
            "brain_age": brain_age,
            "chronological_age": data['age'],
            "age_difference": age_difference,
            "risk": risk,
            "risk_color": risk_color,
            "reasons": reasons,
            "explanation": generate_explanation(data, brain_age, age_difference, reasons)
        })
        
    except Exception as e:
        return jsonify({
            'error': f'Internal server error: {str(e)}'
        }), 500

def generate_explanation(data, brain_age, age_difference, reasons):
    """Generate a human-readable explanation of the results"""
    explanation = []
    
    explanation.append(f"Based on the clinical data provided:")
    explanation.append(f"• Chronological Age: {data['age']} years")
    explanation.append(f"• Estimated Brain Age: {brain_age:.1f} years")
    explanation.append(f"• Age Difference: {age_difference:+.1f} years")
    
    if age_difference > 0:
        explanation.append(f"• Your brain appears to be {age_difference:.1f} years older than your chronological age.")
    elif age_difference < 0:
        explanation.append(f"• Your brain appears to be {abs(age_difference):.1f} years younger than your chronological age.")
    else:
        explanation.append("• Your brain age matches your chronological age.")
    
    if reasons:
        explanation.append("\nKey factors affecting your brain age:")
        for reason in reasons[:5]:  # Limit to top 5 reasons
            explanation.append(f"• {reason}")
    
    return "\n".join(explanation)

@app.route('/predictions', methods=['GET'])
def get_predictions():
    """Get logged predictions (for analysis)"""
    return jsonify({
        'predictions': predictions_log[-100:],  # Return last 100 predictions
        'total_count': len(predictions_log)
    })

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'predictions_logged': len(predictions_log)
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
