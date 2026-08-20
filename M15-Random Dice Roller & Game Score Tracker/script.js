const scoreTracker = {
    1:0,
    2:0,
    3:0,
    4:0,
    5:0,
    6:0,
};

function rollDice() {
    const roll = Math.floor(Math.random() * 6) + 1;
    scoreTracker[roll]++;
    console.log(`you rolled a ${roll}`);
}

function displayScores() {
    console.log(`Dice roll score tracker: `);
    for (const roll in scoreTracker) {
        console.log(`${roll}: ${scoreTracker[roll]} times`);
    }
}

// simulating dice rolls
for (let i = 0; i<100; i++) {
    rollDice();
}

// display result
displayScores();