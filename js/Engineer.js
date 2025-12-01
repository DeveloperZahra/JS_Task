// ===============================
// CLASS: Engineer (inherits Human)
// ===============================
// 
class Engineer extends Human {
    constructor(name, age, id, title, departmentId, salary, workingHours) {
        super(name, age, id);
        this.title = title;
        this.departmentId = departmentId;
        this.salary = salary;
        this.workingHours = workingHours;
    }
}


