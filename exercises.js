const exercises = {
    Chest: [
        "Smith Machine Bench Press",
        "Incline Dumbbell Press",
        "Cable Fly",
        "Peck Deck Fly",
        "Push Up"
    ],
    Back: [
        "Deadlift",
        "Lat Pulldown",
        "T-Bar Row",
        "Seated Cable Row",
        "Pull Ups"
    ],
    Shoulders: [
        "Overhead Press",
        "Lateral Raise",
        "Rear Delt Fly",
        "Shrugs"
    ],
    Biceps: [
        "Barbell Curl",
        "Hammer Curl",
        "Preacher Curl"
    ],
    Triceps: [
        "Triceps Pushdown",
        "Skull Crusher",
        "Overhead Extension"
    ],
    Quads: [
        "Barbell Squat",
        "Leg Press",
        "Leg Extension"
    ],
    Hamstrings: [
        "Romanian Deadlift",
        "Leg Curl"
    ],
    Glutes: [
        "Hip Thrust",
        "Glute Bridge"
    ],
    Calves: [
        "Standing Calf Raise",
        "Seated Calf Raise"
    ],
    Core: [
        "Cable Crunch",
        "Hanging Leg Raise"
    ]
};

function displayExercises() {
    const container = document.getElementById("exercise-library");

    for (const [muscle, movements] of Object.entries(exercises)) {
        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${muscle}</h3>
            <ul>
                ${movements.map(exercise =>
                    `<li>${exercise}</li>`
                ).join("")}
            </ul>
        `;

        container.appendChild(card);
    }
}

displayExercises();