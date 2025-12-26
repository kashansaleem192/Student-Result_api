const express = require('express');
const calculator = require('./calculator');

const app = express();
const PORT = 3000;

app.use(express.json());

// POST Route
app.post('/result', (req, res) => {
    const { name, marks } = req.body;

    if (!name || !Array.isArray(marks)) {
        return res.status(400).json({ error: "Invalid input" });
    }

    const obtained = calculator.obtainedMarks(marks);
    const total = calculator.totalMarks(marks);
    const percentage = calculator.calculatePercentage(obtained, total);
    const grade = calculator.determineGrade(percentage);

    res.json({
        studentName: name,
        obtainedMarks: obtained,
        totalMarks: total,
        percentage: percentage.toFixed(2),
        grade: grade
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

