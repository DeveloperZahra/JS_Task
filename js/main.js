
// ===============================
// CREATE ENGINEER OBJECTS
// ===============================

const engineers = [
    new Engineer("Zahra Al-Habsi", 22, 101, "Software Engineer", "DEP-01", 1200, "8 hrs"),
    new Engineer("Fatima Al-Mamari", 25, 102, "Frontend Engineer", "DEP-02", 1100, "7 hrs"),
    new Engineer("Aisha Al-Rashdi", 23, 103, "Backend Engineer", "DEP-03", 1300, "9 hrs")
];

const container = document.getElementById("engineers-container");

engineers.forEach(eng => {
    const card = document.createElement("div");
    card.className = "engineer-card";

    card.innerHTML = `
        <p><strong>Name:</strong> ${eng.name}</p>
        <p><strong>Age:</strong> ${eng.age}</p>
        <p><strong>ID:</strong> ${eng.id}</p>
        <p><strong>Job Title:</strong> ${eng.title}</p>
        <p><strong>Department:</strong> ${eng.departmentId}</p>
        <p><strong>Salary:</strong> ${eng.salary}</p>
        <p><strong>Working Hours:</strong> ${eng.workingHours}</p>
        <hr>
    `;

    container.appendChild(card);
});
