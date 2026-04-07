# NEUROSCAN Brain Age Estimation - Sample Examples

This document demonstrates how different clinical parameters affect brain age estimation in the NEUROSCAN system. Each example shows the input values and the resulting brain age calculation with explanations of the key contributing factors.

---

## 🎯 Example 1: Optimal Brain Health

### Input Parameters:
```json
{
  "age": 45,
  "gender": "female",
  "education": "high",
  "mmse": 29,
  "moca": 28,
  "bp": "normal",
  "bmi": 22.5,
  "glucose": 85,
  "neuro_history": "no",
  "activity": "high"
}
```

### Result:
- **Chronological Age**: 45 years
- **Estimated Brain Age**: 40.2 years
- **Age Gap**: -4.8 years (Brain age younger)
- **Risk Category**: OPTIMAL
- **Cognitive Risk Index**: 15%

### Key Parameters Analysis:
1. **High Education Level** (-2 years): Advanced education provides cognitive reserve
2. **High Physical Activity** (-3 years): Regular exercise is neuroprotective
3. **Excellent Cognitive Scores** (MMSE 29, MoCA 28): No cognitive impairment detected
4. **Normal Blood Pressure**: Healthy vascular system supports brain health
5. **No Neurological History**: Clean neurological background

---

## 🚨 Example 2: High Risk Profile

### Input Parameters:
```json
{
  "age": 52,
  "gender": "male",
  "education": "low",
  "mmse": 22,
  "moca": 20,
  "bp": "high",
  "bmi": 32.1,
  "glucose": 165,
  "neuro_history": "yes",
  "activity": "low"
}
```

### Result:
- **Chronological Age**: 52 years
- **Estimated Brain Age**: 67.8 years
- **Age Gap**: +15.8 years (Brain age older)
- **Risk Category**: CRITICAL
- **Cognitive Risk Index**: 92%

### Key Parameters Analysis:
1. **Neurological History** (+6 years): Previous neurological conditions significantly impact brain age
2. **Low MMSE Score** (+5 years): Score below 24 indicates cognitive impairment
3. **Low Physical Activity** (+3 years): Sedentary lifestyle accelerates brain aging
4. **High Blood Pressure** (+3 years): Hypertension damages cerebral blood vessels
5. **High BMI** (+3 years): Obesity increases inflammation and metabolic stress

---

## ⚖️ Example 3: Moderate Risk with Mixed Factors

### Input Parameters:
```json
{
  "age": 38,
  "gender": "male",
  "education": "medium",
  "mmse": 26,
  "moca": 24,
  "bp": "high",
  "bmi": 28.5,
  "glucose": 125,
  "neuro_history": "no",
  "activity": "medium"
}
```

### Result:
- **Chronological Age**: 38 years
- **Estimated Brain Age**: 43.5 years
- **Age Gap**: +5.5 years (Brain age older)
- **Risk Category**: ELEVATED
- **Cognitive Risk Index**: 65%

### Key Parameters Analysis:
1. **High Blood Pressure** (+3 years): Early vascular aging effects
2. **Borderline Glucose** (+1 year): Pre-diabetic metabolic stress
3. **Elevated BMI** (+2 years): Overweight status affects brain health
4. **Medium Education Level**: Neutral cognitive reserve
5. **MoCA Score 24** (+4 years): Borderline cognitive performance

---

## 🌟 Example 4: Young Brain with Protective Factors

### Input Parameters:
```json
{
  "age": 58,
  "gender": "female",
  "education": "high",
  "mmse": 28,
  "moca": 27,
  "bp": "normal",
  "bmi": 21.8,
  "glucose": 78,
  "neuro_history": "no",
  "activity": "high"
}
```

### Result:
- **Chronological Age**: 58 years
- **Estimated Brain Age**: 51.3 years
- **Age Gap**: -6.7 years (Brain age younger)
- **Risk Category**: OPTIMAL
- **Cognitive Risk Index**: 12%

### Key Parameters Analysis:
1. **High Education** (-2 years): Strong cognitive reserve from advanced education
2. **High Physical Activity** (-3 years): Exercise maintains neuroplasticity
3. **Excellent Cognitive Scores**: No signs of cognitive decline
4. **Optimal Metabolic Markers**: Healthy glucose and BMI
5. **Female Gender**: Slight protective advantage in brain aging patterns

---

## 📊 Example 5: Normal Aging Pattern

### Input Parameters:
```json
{
  "age": 65,
  "gender": "male",
  "education": "medium",
  "mmse": 27,
  "moca": 25,
  "bp": "normal",
  "bmi": 25.2,
  "glucose": 95,
  "neuro_history": "no",
  "activity": "medium"
}
```

### Result:
- **Chronological Age**: 65 years
- **Estimated Brain Age**: 66.1 years
- **Age Gap**: +1.1 years (Normal aging)
- **Risk Category**: NORMAL
- **Cognitive Risk Index**: 35%

### Key Parameters Analysis:
1. **Age-Appropriate Cognitive Scores**: Normal for chronological age
2. **Medium Activity Level**: Adequate but not optimal exercise
3. **Normal Vascular Health**: Blood pressure within healthy range
4. **Stable Metabolic Profile**: BMI and glucose in normal ranges
5. **No Major Risk Factors**: Absence of significant neurological issues

---

## 🔍 Parameter Impact Summary

### High Impact Parameters (±5-6 years):
- **Neurological Disorders**: +6 years (most significant risk factor)
- **MMSE Score < 24**: +5 years (cognitive impairment indicator)
- **High Physical Activity**: -3 years (strong protective factor)

### Moderate Impact Parameters (±2-3 years):
- **MoCA Score < 26**: +4 years (mild cognitive impairment)
- **High Blood Pressure**: +3 years (vascular damage)
- **High Glucose > 140**: +3 years (metabolic stress)
- **High BMI ≥ 30**: +3 years (obesity-related inflammation)
- **Low Physical Activity**: +3 years (sedentary lifestyle)
- **High Education**: -2 years (cognitive reserve)

### Minor Impact Parameters (±1-2 years):
- **Low Education**: +2 years (reduced cognitive reserve)
- **Low Blood Pressure**: +1 year (potential hypoperfusion)
- **Borderline Glucose**: +1 year (early metabolic changes)
- **Male Gender**: +1 year (slight disadvantage in brain aging)

---

## 📈 Risk Category Thresholds

| Age Gap | Risk Category | Cognitive Risk Index | Color Code |
|---------|---------------|---------------------|------------|
| -2 to +2 | OPTIMAL | 10-25% | 🟢 Green |
| +2 to +5 | NORMAL | 25-45% | 🔵 Blue |
| +5 to +10 | ELEVATED | 45-70% | 🟡 Amber |
| +10 to +15 | HIGH RISK | 70-85% | 🟠 Orange |
| +15+ | CRITICAL | 85-100% | 🔴 Red |

---

## 💡 Clinical Interpretation Guidelines

### **Younger Brain Age** (Negative Gap)
- Indicates **neuroprotective factors** are dominant
- Suggests **healthy lifestyle** and good cognitive reserve
- Associated with **reduced dementia risk**
- Goal: **Maintain current lifestyle patterns**

### **Older Brain Age** (Positive Gap > 2 years)
- Indicates **accelerated brain aging**
- Suggests **modifiable risk factors** present
- Associated with **increased cognitive decline risk**
- Goal: **Address identified risk factors**

### **Normal Brain Age** (Gap ±2 years)
- Indicates **typical aging trajectory**
- Suggests **balanced risk profile**
- Associated with **average population risk**
- Goal: **Preventive health maintenance**

---

## 🎯 Key Takeaways

1. **Physical activity** and **education** are the strongest protective factors
2. **Neurological history** and **cognitive scores** are the biggest risk indicators
3. **Metabolic health** (BMI, glucose, blood pressure) significantly impacts brain aging
4. **Multiple small factors** can combine to create significant age gaps
5. **Early intervention** on modifiable factors can slow brain aging progression

---

*Note: These examples are based on the NEUROSCAN v4.2 computational neuroscience algorithm. Individual results may vary based on specific clinical contexts and additional factors not included in this model.*
