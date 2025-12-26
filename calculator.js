function obtainedMarks(marks) {
    return marks.reduce((total, mark) => {
        if (typeof mark !== 'number' || mark < 0 || mark > 100) {
            throw new Error("Each mark must be a number between 0 and 100");
        }
        return total + mark;
    }, 0);
}

function totalMarks(marks) {
    return marks.length * 100;
}

function calculatePercentage(obtained, total) {
    if (total === 0) return 0; // avoid division by zero
    return (obtained / total) * 100;
}

function determineGrade(percentage) {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
}

// Convenience function (optional)
function calculateResult(marks) {
    if (!Array.isArray(marks) || marks.length === 0) {
        throw new Error("Marks must be a non-empty array");
    }
    const obtained = obtainedMarks(marks);
    const total = totalMarks(marks);
    const percentage = calculatePercentage(obtained, total);
    const grade = determineGrade(percentage);

    return {
        obtained,
        total,
        percentage: Number(percentage.toFixed(2)),
        grade
    };
}

module.exports = {
    obtainedMarks,
    totalMarks,
    calculatePercentage,
    determineGrade,
    calculateResult
};