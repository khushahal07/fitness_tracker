let menu=document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar');

menu.onclick=() => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll=() => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

// Simple BMI Calculator function
function calculateSimpleBMI() {
    console.log('BMI calculation started'); // Debug log
    
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    
    console.log('Weight:', weight, 'Height:', height); // Debug log

    // Validation
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        console.log('Validation failed'); // Debug log
        showError('Please enter valid weight and height values.');
        return;
    }

    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    
    // Calculate ideal weight range
    const idealWeightMin = (18.5 * heightInMeters * heightInMeters).toFixed(1);
    const idealWeightMax = (24.9 * heightInMeters * heightInMeters).toFixed(1);
    
    // Get BMI category and color
    const bmiData = getBMICategory(bmi);
    
    // Get simple recommendations
    const recommendations = getSimpleRecommendations(bmi);
    
    console.log('BMI calculated:', bmi); // Debug log
    
    // Display simple result
    document.getElementById('result').innerHTML = `
        <div class="bmi-result">
            <div class="result-header">
                <h3>Your BMI Result</h3>
                <div class="bmi-value ${bmiData.category.toLowerCase()}">
                    <span class="bmi-number">${bmi}</span>
                    <span class="bmi-category">${bmiData.category}</span>
                </div>
            </div>
            
            <div class="result-details">
                <div class="detail-item">
                    <h4>📊 BMI Category</h4>
                    <p class="${bmiData.category.toLowerCase()}">${bmiData.category} (${bmiData.range})</p>
                </div>
                
                <div class="detail-item">
                    <h4>⚖️ Ideal Weight Range</h4>
                    <p>${idealWeightMin} - ${idealWeightMax} kg</p>
                </div>
                
                <div class="detail-item">
                    <h4>💡 Health Tips</h4>
                    <ul>
                        ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // Highlight the corresponding BMI category in the chart
    highlightBMICategory(bmi);
}

// Get simple health recommendations
function getSimpleRecommendations(bmi) {
    const recommendations = [];
    
    if (bmi < 18.5) {
        recommendations.push('Focus on healthy weight gain through balanced nutrition');
        recommendations.push('Include strength training to build muscle mass');
        recommendations.push('Consult a healthcare provider for personalized advice');
    } else if (bmi >= 18.5 && bmi < 25) {
        recommendations.push('Maintain your current healthy lifestyle');
        recommendations.push('Continue regular exercise and balanced diet');
        recommendations.push('Monitor your weight regularly');
    } else if (bmi >= 25 && bmi < 30) {
        recommendations.push('Focus on gradual weight loss through diet and exercise');
        recommendations.push('Aim for 150+ minutes of moderate exercise per week');
        recommendations.push('Reduce portion sizes and choose nutrient-dense foods');
    } else {
        recommendations.push('Consider consulting a healthcare provider');
        recommendations.push('Focus on sustainable lifestyle changes');
        recommendations.push('Start with small, achievable goals');
    }
    
    return recommendations;
}

// Get BMI category information
function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return { category: 'Underweight', range: '< 18.5', color: '#ffd93d' };
    } else if (bmi >= 18.5 && bmi < 25) {
        return { category: 'Normal', range: '18.5 - 24.9', color: '#00ffff' };
    } else if (bmi >= 25 && bmi < 30) {
        return { category: 'Overweight', range: '25.0 - 29.9', color: '#ff9f43' };
    } else {
        return { category: 'Obese', range: '≥ 30.0', color: '#ff6b6b' };
    }
}



// Highlight BMI category in chart
function highlightBMICategory(bmi) {
    document.querySelectorAll('.chart-item').forEach(item => {
        item.classList.remove('active');
    });
    
    if (bmi < 18.5) {
        document.querySelector('.chart-item.underweight').classList.add('active');
    } else if (bmi >= 18.5 && bmi < 25) {
        document.querySelector('.chart-item.normal').classList.add('active');
    } else if (bmi >= 25 && bmi < 30) {
        document.querySelector('.chart-item.overweight').classList.add('active');
    } else {
        document.querySelector('.chart-item.obese').classList.add('active');
    }
}

// Utility functions
function showError(message) {
    document.getElementById('result').innerHTML = `
        <div class="error-message">
            <i class='bx bx-error'></i>
            <p>${message}</p>
        </div>
    `;
}

function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <i class='bx bx-check'></i>
        <p>${message}</p>
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// Make function globally accessible
window.calculateSimpleBMI = calculateSimpleBMI;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('BMI Calculator loaded successfully');
    // Simple initialization - no complex setup needed
});