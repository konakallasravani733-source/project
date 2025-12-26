// Candidate data (array of objects)
const candidates = [
    {
        name: "A. Kumar",
        party: "People Party",
        agenda: "Youth Development"
    },
    {
        name: "S. Reddy",
        party: "Unity Party",
        agenda: "Education Reform"
    },
    {
        name: "R. Sharma",
        party: "National Front",
        agenda: "Employment Growth"
    }
];

// Using MAP to display candidates
const candidateCards = candidates.map(candidate => {
    return `
        <div class="card">
            <h3>${candidate.name}</h3>
            <p><strong>Party:</strong> ${candidate.party}</p>
            <p><strong>Agenda:</strong> ${candidate.agenda}</p>
        </div>
    `;
});

// Display on UI
document.getElementById("candidateList").innerHTML = candidateCards.join("");
