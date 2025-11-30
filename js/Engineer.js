// ===============================
// CLASS: Engineer (inherits Human)
// ===============================
class Engineer extends Human {
    constructor(name, age, id, title, departmentId, salary, workingHours) {
        super(name, age, id);
        this.title = title;
        this.departmentId = departmentId;
        this.salary = salary;
        this.workingHours = workingHours;
    }
}


// ===============================
// CREATE ENGINEER OBJECTS
// ===============================
const engineers = [
    new Engineer("Zahra Al-Habsi", 22, 101, "Software Engineer", "DEP-01", 1200, "8 hrs"),
    new Engineer("Fatima Al-Mamari", 25, 102, "Frontend Engineer", "DEP-02", 1100, "7 hrs"),
    new Engineer("Aisha Al-Rashdi", 23, 103, "Backend Engineer", "DEP-03", 1300, "9 hrs")
];

// ===============================
// PRINT ENGINEERS INTO HTML
// ===============================
const container = document.getElementById("engineers-container");

engineers.forEach(eng => {
    const card = document.createElement("div");
    card.classList.add("engineer-card");

    card.innerHTML = `
        <h2>${eng.name}</h2>
        <p><strong>Title:</strong> ${eng.title}</p>
        <p><strong>Age:</strong> ${eng.age}</p>
        <p><strong>Department ID:</strong> ${eng.departmentId}</p>
        <p><strong>Salary:</strong> ${eng.salary} OMR</p>
        <p><strong>Working Hours:</strong> ${eng.workingHours}</p>
        <hr>
    `;

    container.appendChild(card);
});
