// Brain Age Estimation App JavaScript
class BrainAgeApp {
    constructor() {
        this.chart = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupFormValidation();
    }

    setupEventListeners() {
        const form = document.getElementById('brain-age-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit();
            });
        }

        // Add input validation listeners
        const inputs = document.querySelectorAll('input[type="number"]');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.validateInput(input);
            });
        });
    }

    setupFormValidation() {
        // Set up real-time validation
        const mmseInput = document.getElementById('mmse');
        const mocaInput = document.getElementById('moca');
        const bmiInput = document.getElementById('bmi');
        const ageInput = document.getElementById('age');

        if (mmseInput) {
            mmseInput.addEventListener('blur', () => {
                const value = parseFloat(mmseInput.value);
                if (value < 0 || value > 30) {
                    this.showInputError(mmseInput, 'MMSE score must be between 0-30');
                } else {
                    this.clearInputError(mmseInput);
                }
            });
        }

        if (mocaInput) {
            mocaInput.addEventListener('blur', () => {
                const value = parseFloat(mocaInput.value);
                if (value < 0 || value > 30) {
                    this.showInputError(mocaInput, 'MoCA score must be between 0-30');
                } else {
                    this.clearInputError(mocaInput);
                }
            });
        }

        if (bmiInput) {
            bmiInput.addEventListener('blur', () => {
                const value = parseFloat(bmiInput.value);
                if (value < 10 || value > 50) {
                    this.showInputError(bmiInput, 'BMI seems unrealistic (should be 10-50)');
                } else {
                    this.clearInputError(bmiInput);
                }
            });
        }

        if (ageInput) {
            ageInput.addEventListener('blur', () => {
                const value = parseFloat(ageInput.value);
                if (value < 0 || value > 120) {
                    this.showInputError(ageInput, 'Age seems unrealistic');
                } else {
                    this.clearInputError(ageInput);
                }
            });
        }
    }

    validateInput(input) {
        const min = parseFloat(input.min);
        const max = parseFloat(input.max);
        const value = parseFloat(input.value);

        if (isNaN(value)) return;

        if (value < min) {
            input.value = min;
        } else if (value > max) {
            input.value = max;
        }
    }

    showInputError(input, message) {
        this.clearInputError(input);
        input.style.borderColor = '#ef4444';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'input-error';
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        
        input.parentNode.appendChild(errorDiv);
    }

    clearInputError(input) {
        input.style.borderColor = '';
        const errorDiv = input.parentNode.querySelector('.input-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    async handleFormSubmit() {
        const btn = document.getElementById('predict-btn');
        const btnText = btn.querySelector('.btn-text');
        const btnLoader = btn.querySelector('.btn-loader');

        // Show loading state
        btn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';

        try {
            const formData = this.getFormData();
            
            const response = await fetch('/predict', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Prediction failed');
            }

            this.displayResults(data);
            this.createVisualization(data);

        } catch (error) {
            this.showError(error.message);
        } finally {
            // Reset button state
            btn.disabled = false;
            btnText.style.display = 'inline-block';
            btnLoader.style.display = 'none';
        }
    }

    getFormData() {
        const form = document.getElementById('brain-age-form');
        const formData = new FormData(form);
        
        return {
            age: parseInt(formData.get('age')),
            gender: formData.get('gender'),
            education: formData.get('education'),
            mmse: parseFloat(formData.get('mmse')),
            moca: parseFloat(formData.get('moca')),
            bp: formData.get('bp'),
            bmi: parseFloat(formData.get('bmi')),
            glucose: parseInt(formData.get('glucose')),
            neuro_history: formData.get('neuro_history'),
            activity: formData.get('activity')
        };
    }

    displayResults(data) {
        // Show results section
        const resultsSection = document.getElementById('results');
        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth' });

        // Update age values with animation
        this.animateValue('chronological-age', 0, data.chronological_age, 1000);
        this.animateValue('brain-age', 0, data.brain_age, 1000);

        // Update age difference
        const differenceElement = document.querySelector('#age-difference .difference-value');
        const difference = data.age_difference;
        differenceElement.textContent = `${difference > 0 ? '+' : ''}${difference.toFixed(1)} years`;
        
        // Color code the difference
        if (difference > 5) {
            differenceElement.style.color = '#ef4444'; // red
        } else if (difference > 2) {
            differenceElement.style.color = '#f59e0b'; // amber
        } else if (difference < -2) {
            differenceElement.style.color = '#10b981'; // green
        } else {
            differenceElement.style.color = '#3b82f6'; // blue
        }

        // Update risk indicator
        this.updateRiskIndicator(data);

        // Update explanation
        const explanationContent = document.getElementById('explanation-content');
        explanationContent.textContent = data.explanation;

        // Update factors list
        const factorsList = document.getElementById('factors-list');
        factorsList.innerHTML = '';
        data.reasons.forEach(reason => {
            const li = document.createElement('li');
            li.textContent = reason;
            factorsList.appendChild(li);
        });
    }

    updateRiskIndicator(data) {
        const riskFill = document.getElementById('risk-fill');
        const riskText = document.querySelector('.risk-text');
        
        // Calculate risk percentage (0-100%)
        let riskPercentage = 50; // Default to middle
        
        if (data.age_difference > 10) {
            riskPercentage = 90;
        } else if (data.age_difference > 5) {
            riskPercentage = 75;
        } else if (data.age_difference > 2) {
            riskPercentage = 60;
        } else if (data.age_difference < -5) {
            riskPercentage = 10;
        } else if (data.age_difference < -2) {
            riskPercentage = 25;
        } else {
            riskPercentage = 40;
        }

        // Animate the risk bar
        setTimeout(() => {
            riskFill.style.width = `${riskPercentage}%`;
        }, 100);

        // Update risk badge
        riskText.textContent = data.risk;
        riskText.style.backgroundColor = data.risk_color;
        riskText.style.color = 'white';
    }

    createVisualization(data) {
        // Show visualization section
        const visualizationSection = document.getElementById('visualization');
        visualizationSection.style.display = 'block';

        const ctx = document.getElementById('brain-age-chart').getContext('2d');
        
        // Destroy existing chart if it exists
        if (this.chart) {
            this.chart.destroy();
        }

        // Create new chart
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Chronological Age', 'Brain Age'],
                datasets: [{
                    label: 'Age Comparison',
                    data: [data.chronological_age, data.brain_age],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',  // blue
                        data.risk_color + 'CC'  // risk color with transparency
                    ],
                    borderColor: [
                        'rgba(59, 130, 246, 1)',
                        data.risk_color
                    ],
                    borderWidth: 2,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 12,
                        borderRadius: 8,
                        titleFont: {
                            size: 14,
                            weight: 'bold'
                        },
                        bodyFont: {
                            size: 13
                        },
                        callbacks: {
                            label: function(context) {
                                return `Age: ${context.parsed.y.toFixed(1)} years`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: Math.max(data.chronological_age, data.brain_age) + 10,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)',
                            drawBorder: false
                        },
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.8)',
                            font: {
                                size: 12
                            },
                            callback: function(value) {
                                return value + ' yrs';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.8)',
                            font: {
                                size: 13,
                                weight: '500'
                            }
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    animateValue(elementId, start, end, duration) {
        const element = document.getElementById(elementId);
        const range = end - start;
        const increment = range / (duration / 16); // 60 FPS
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = current.toFixed(1);
        }, 16);
    }

    showError(message) {
        const modal = document.getElementById('error-modal');
        const errorMessage = document.getElementById('error-message');
        
        errorMessage.textContent = message;
        modal.style.display = 'flex';
    }
}

// Global function to close error modal
function closeErrorModal() {
    const modal = document.getElementById('error-modal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('error-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BrainAgeApp();
});

// Add some sample data for testing (optional)
const sampleData = {
    age: 45,
    gender: 'male',
    education: 'high',
    mmse: 26,
    moca: 25,
    bp: 'high',
    bmi: 29,
    glucose: 150,
    neuro_history: 'no',
    activity: 'low'
};

// Function to fill form with sample data (for testing)
function fillSampleData() {
    Object.keys(sampleData).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.value = sampleData[key];
        }
    });
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to submit form
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const form = document.getElementById('brain-age-form');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape to close modal
    if (e.key === 'Escape') {
        closeErrorModal();
    }
});
