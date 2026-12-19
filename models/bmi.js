function calculateBMI(weight, height) {
    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return null;
    }

    const bmi = weight / (height * height);
    if (!Number.isFinite(bmi) || bmi <= 0) return null;

    let category, color;
    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = 'overweight';
    } else {
        category = 'Obese';
        color = 'obese';
    }
    return { bmi: bmi.toFixed(2), category, color };
}

module.exports = calculateBMI;
