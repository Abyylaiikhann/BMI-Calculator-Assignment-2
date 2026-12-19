const express = require('express');
const path = require('node:path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found.' });
});

app.use((err, req, res, next) => {
    if (err.status === 400) {
        return res.status(400).json({ error: 'Invalid request data.' });
    }
    res.status(500).json({ error: 'Internal server error.' });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

module.exports = app;
