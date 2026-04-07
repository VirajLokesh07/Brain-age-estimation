def estimate_brain_age(data):
    """
    Rule-based brain age estimation using clinical attributes.
    
    Args:
        data (dict): Dictionary containing clinical attributes
            - age: Chronological age
            - gender: 'male' or 'female'
            - education: 'low', 'medium', or 'high'
            - mmse: MMSE score (0-30)
            - moca: MoCA score (0-30)
            - bp: 'normal', 'high', or 'low'
            - bmi: Body Mass Index
            - glucose: Blood glucose level
            - neuro_history: 'yes' or 'no'
            - activity: 'low', 'medium', or 'high'
    
    Returns:
        dict: Contains brain_age, reasons, and validation status
    """
    age = data['age']
    brain_age = age
    reasons = []
    
    # Validation
    validation_errors = []
    
    if not (0 <= data['mmse'] <= 30):
        validation_errors.append("MMSE score must be between 0-30")
    
    if not (0 <= data['moca'] <= 30):
        validation_errors.append("MoCA score must be between 0-30")
    
    if data['bmi'] < 10 or data['bmi'] > 50:
        validation_errors.append("BMI seems unrealistic (should be 10-50)")
    
    if data['age'] < 0 or data['age'] > 120:
        validation_errors.append("Age seems unrealistic")
    
    if validation_errors:
        return {
            'brain_age': age,
            'reasons': validation_errors,
            'validation_errors': validation_errors,
            'valid': False
        }
    
    # Cognitive Scores (strong indicators)
    if data['mmse'] < 24:
        brain_age += 5
        reasons.append("Low MMSE score (<24) increased brain age by 5 years")
    elif data['mmse'] < 27:
        brain_age += 2
        reasons.append("Moderate MMSE score (24-26) increased brain age by 2 years")

    if data['moca'] < 26:
        brain_age += 4
        reasons.append("Low MoCA score (<26) increased brain age by 4 years")

    # Education (protective factor)
    if data['education'] == 'low':
        brain_age += 2
        reasons.append("Low education level increased brain age by 2 years")
    elif data['education'] == 'high':
        brain_age -= 2
        reasons.append("High education level decreased brain age by 2 years")

    # BMI
    if data['bmi'] >= 30:
        brain_age += 3
        reasons.append("Obesity (BMI ≥30) increased brain age by 3 years")
    elif data['bmi'] < 18.5:
        brain_age += 2
        reasons.append("Underweight (BMI <18.5) increased brain age by 2 years")

    # Blood Pressure
    if data['bp'] == 'high':
        brain_age += 3
        reasons.append("High blood pressure increased brain age by 3 years")
    elif data['bp'] == 'low':
        brain_age += 1
        reasons.append("Low blood pressure increased brain age by 1 year")

    # Glucose
    if data['glucose'] > 140:
        brain_age += 3
        reasons.append("High blood glucose (>140) increased brain age by 3 years")
    elif data['glucose'] > 100:
        brain_age += 1
        reasons.append("Elevated blood glucose (100-140) increased brain age by 1 year")

    # Neurological disorders
    if data['neuro_history'] == 'yes':
        brain_age += 6
        reasons.append("History of neurological disorders increased brain age by 6 years")

    # Physical activity (protective)
    if data['activity'] == 'low':
        brain_age += 3
        reasons.append("Low physical activity increased brain age by 3 years")
    elif data['activity'] == 'high':
        brain_age -= 3
        reasons.append("High physical activity decreased brain age by 3 years")

    # Gender (optional mild adjustment)
    if data['gender'] == 'male':
        brain_age += 1
        reasons.append("Male gender increased brain age by 1 year")

    return {
        'brain_age': max(0, brain_age),  # Ensure non-negative
        'reasons': reasons,
        'validation_errors': [],
        'valid': True
    }
