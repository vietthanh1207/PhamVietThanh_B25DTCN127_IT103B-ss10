let players = [
    { name: "Messi", goals: 25 },
    { name: "Ronaldo", goals: 30 },
    { name: "Neymar", goals: 18 },
    { name: "Mbappe", goals: 13 },
    { name: "Haaland", goals: 0 }
];

function getFilteredTotalGoals(minGoals, teamPlayers) {
    let totalGoals = 0;

    for (let i = 0; i < teamPlayers.length; i++) {
        if (teamPlayers[i].goals >= minGoals) {
            totalGoals += teamPlayers[i].goals;
        }
    }

    return totalGoals;
}

let result1 = getFilteredTotalGoals(5, players);
console.log("Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là : " + result1);

let result2 = getFilteredTotalGoals(50, players);
console.log("Tổng các bàn thắng của các cầu thủ đạt đủ chỉ tiêu là : " + result2);