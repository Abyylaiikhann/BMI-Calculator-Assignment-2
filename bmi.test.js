const test = require('node:test');
const assert = require('node:assert/strict');
const calculateBMI = require('./models/bmi');

test('calculates BMI and category', () => {
    assert.deepEqual(calculateBMI(70, 1.75), { bmi: '22.86', category: 'Normal weight', color: 'normal' });
});
test('checks category boundaries', () => {
    for (const [value, category] of [[18.49,'Underweight'], [18.5,'Normal weight'], [24.95,'Normal weight'], [25,'Overweight'], [29.95,'Overweight'], [30,'Obese']]) {
        assert.equal(calculateBMI(value, 1).category, category);
    }
});
test('rejects invalid input', () => {
    for (const [weight,height] of [[0,1.75], [70,0], [-1,1.75], [70,-1], [NaN,1.75], [70,Infinity]]) {
        assert.equal(calculateBMI(weight,height), null);
    }
});

test('classifies BMI before rounding', () => {
    assert.equal(calculateBMI(24.999, 1).bmi, '25.00');
    assert.equal(calculateBMI(24.999, 1).category, 'Normal weight');
    assert.equal(calculateBMI(29.999, 1).category, 'Overweight');
});
