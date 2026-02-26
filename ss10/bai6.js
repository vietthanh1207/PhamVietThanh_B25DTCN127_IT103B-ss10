let players = [
    {
        name: "Messi",
        matches: 34,
        goals: 25,
        assists: 15,
        yellowCards: 3
    },
    {
        name: "Ronaldo",
        matches: 38,
        goals: 30,
        assists: 10,
        yellowCards: 2
    },
    {
        name: "Neymar",
        matches: 32,
        goals: 18,
        assists: 20,
        yellowCards: 4
    },
    {
        name: "Mbappe",
        matches: 20,
        goals: 22,
        assists: 5,
        yellowCards: 1
    }
];

function generateRankingReport(minMatches, players) {
    let filteredPlayers = players.filter(p => p.matches >= minMatches);

    let rankedPlayers = filteredPlayers.map((p, index) => {
        let performanceScore = (p.goals + p.assists) / p.matches;
        performanceScore = Number(performanceScore.toFixed(2));

        let efficiencyScore =
            performanceScore - (p.yellowCards / p.matches) * 10;
        efficiencyScore = Number(efficiencyScore.toFixed(2));

        return {
            ...p,
            performanceScore,
            efficiencyScore,
            originalIndex: index
        };
    });

  
    rankedPlayers.sort((a, b) => {
        if (b.efficiencyScore !== a.efficiencyScore) {
            return b.efficiencyScore - a.efficiencyScore;
        }
        if (b.performanceScore !== a.performanceScore) {
            return b.performanceScore - a.performanceScore;
        }
        if (b.goals !== a.goals) {
            return b.goals - a.goals;
        }
        return a.originalIndex - b.originalIndex; 
    });

    console.log("XẾP HẠNG ĐỘI BÓNG (từ minMatches trở lên)\n");

    for (let i = 0; i < rankedPlayers.length; i++) {
        let p = rankedPlayers[i];
        console.log(
            (i + 1) +
                ". " +
                p.name +
                " - Efficiency: " +
                p.efficiencyScore +
                " | Performance: " +
                p.performanceScore +
                " | Goals: " +
                p.goals
        );
        console.log("");
    }

    console.log("Tổng số cầu thủ xếp hạng: " + rankedPlayers.length);

    if (rankedPlayers.length > 0) {
        console.log("Cầu thủ xuất sắc nhất: " + rankedPlayers[0].name);

        let top3 = rankedPlayers.slice(0, 3);
        let sumEfficiency = 0;

        for (let i = 0; i < top3.length; i++) {
            sumEfficiency += top3[i].efficiencyScore;
        }

        let avgEfficiency = sumEfficiency / top3.length;
        console.log(
            "Trung bình efficiency top 3: " +
                avgEfficiency.toFixed(2)
        );
    }
}

generateRankingReport(30, players);