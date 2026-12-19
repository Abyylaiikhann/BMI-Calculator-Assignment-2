const fs = require('node:fs/promises');
const path = require('node:path');
const calculateBMI = require('../models/bmi');

async function showForm(req, res) {
    try {
        const html = await fs.readFile(path.join(__dirname, '../views/index.html'), 'utf8');
        res.status(200).send(html);
    } catch (error) {
        res.status(500).send('Could not load the page.');
    }
}

function calculate(req, res) {
    const { weight, height } = req.body || {};
    const validType = value => typeof value === 'number' || typeof value === 'string';

    if (!validType(weight) || !validType(height)) {
        return res.status(400).json({ error: 'Please enter positive numbers for weight and height.' });
    }

    const result = calculateBMI(Number(weight), Number(height));
    if (!result) {
        return res.status(400).json({ error: 'Please enter positive numbers for weight and height.' });
    }

    res.status(200).json(result);
}

module.exports = { showForm, calculate };
