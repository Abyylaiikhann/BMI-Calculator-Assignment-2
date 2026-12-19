const form = document.getElementById('bmi-form');
const result = document.getElementById('result');

function showError(message) {
    result.hidden = false;
    result.className = 'result error';
    result.textContent = message;
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const weight = Number(form.elements.weight.value);
    const height = Number(form.elements.height.value);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        showError('Please enter positive numbers for weight and height.');
        return;
    }

    try {
        const response = await fetch('/calculate-bmi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ weight, height })
        });
        const data = await response.json();
        if (!response.ok) {
            showError(data.error || 'Something went wrong.');
            return;
        }
        result.hidden = false;
        result.className = 'result ' + data.color;
        const score = document.createElement('strong');
        score.textContent = 'Your BMI: ' + data.bmi;
        const category = document.createElement('p');
        category.textContent = data.category;
        result.replaceChildren(score, category);
    } catch (error) {
        showError('Could not connect to the server. Please try again.');
    }
});

form.addEventListener('input', () => {
    result.hidden = true;
});
