let players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Neymar", years: 12, salary: 85 },
    { name: "Mbappe", years: 8, salary: 80 }
];

function analyzeSalary(minYears, teamPlayers) {
    let filteredPlayers = [];

    for (let i = 0; i < teamPlayers.length; i++) {
        if (teamPlayers[i].years >= minYears) {
            filteredPlayers.push(teamPlayers[i]);
        }
    }

    if (filteredPlayers.length === 0) {
        return {
            totalSalary: 0,
            highestPaid: null,
            lowestPaid: null
        };
    }

    let totalSalary = 0;
    let highestPaid = filteredPlayers[0];
    let lowestPaid = filteredPlayers[0];

    for (let i = 0; i < filteredPlayers.length; i++) {
        let player = filteredPlayers[i];
        totalSalary += player.salary;

        if (player.salary > highestPaid.salary) {
            highestPaid = player;
        }

        if (player.salary < lowestPaid.salary) {
            lowestPaid = player;
        }
    }

    return {
        totalSalary: totalSalary,
        highestPaid: highestPaid,
        lowestPaid: lowestPaid
    };
}

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));