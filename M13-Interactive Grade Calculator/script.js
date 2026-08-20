function calculateAvg(score1, score2, score3){
    return(score1+score2+score3) / 3
}

function assignGrade(avg) {
    if (avg >=90) {
        return "A";
    } else if (avg >= 80) {
        return "B";
    } else if (avg >= 70) {
        return "C";
    } else {
        return "D"
    }
}

// get user input
// const score1 = parseFloat(prompt("Enter first score: "));
// const score2 = parseFloat(prompt("Enter second score: "));
// const score3 = parseFloat(prompt("Enter third score: "));

const scores = [];
for (let i = 0; i<3; i++) {
    const score = prompt(`Enter ${i+1} Score`)
    scores.push(parseFloat(score));
}

const avg = calculateAvg(...scores);
const grade = assignGrade(avg);

console.log(`Average Score: ${avg}`);
console.log(`Final Grade: ${grade}`);