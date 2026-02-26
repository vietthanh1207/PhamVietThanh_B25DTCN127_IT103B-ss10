let teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: [
            {
                season: "2021-2022",
                matches: 30,
                goals: 20,
                assists: 10,
                yellowCards: 2
            },
            {
                season: "2022-2023",
                matches: 32,
                goals: 19,
                assists: 16,
                yellowCards: 1
            },
            {
                season: "2023-2024",
                matches: 32,
                goals: 25,
                assists: 15,
                yellowCards: 3
            }
        ]
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: [
            {
                season: "2022-2023",
                matches: 28,
                goals: 18,
                assists: 5,
                yellowCards: 4
            }
        ]
    }
];

function generatePlayerSeasonReport(playerName, teamHistory) {
    let player = teamHistory.find(p => p.name === playerName);

    if (!player) {
        return "Không tìm thấy cầu thủ " + playerName;
    }

    let totalMatches = 0;
    let totalGoals = 0;
    let totalAssists = 0;
    let totalYellowCards = 0;

    let bestSeason = null;

    for (let i = 0; i < player.seasons.length; i++) {
        let season = player.seasons[i];

        totalMatches += season.matches;
        totalGoals += season.goals;
        totalAssists += season.assists;
        totalYellowCards += season.yellowCards;

        if (
            bestSeason === null ||
            season.goals > bestSeason.goals ||
            (season.goals === bestSeason.goals && season.assists > bestSeason.assists)
        ) {
            bestSeason = {
                season: season.season,
                goals: season.goals,
                assists: season.assists
            };
        }
    }

    let report = {
        name: player.name,
        position: player.position,
        nationality: player.nationality,
        careerStats: {
            totalMatches: totalMatches,
            totalGoals: totalGoals,
            totalAssists: totalAssists,
            totalYellowCards: totalYellowCards,
            averageGoalsPerMatch: Number((totalGoals / totalMatches).toFixed(2)),
            averageAssistsPerMatch: Number((totalAssists / totalMatches).toFixed(2)),
            bestSeason: bestSeason
        }
    };

    console.log(report);
}

generatePlayerSeasonReport("Messi", teamHistory);