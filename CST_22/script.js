let students = [
    {id: 1, name: "Aman", marks: 75, attendance: 85},
    {id: 2, name: "Riya", marks: 55, attendance: 80},
    {id: 3, name: "Simran", marks: 90, attendance: 95},
    {id: 4, name: "Rahul", marks: 65, attendance: 75},
    {id: 5, name: "Neha", marks: 45, attendance: 70}
];


let student = students.find(s => s.id === 3);
document.write("<h2>Student with ID 3</h2>");
document.write(student.name + " - " + student.marks);

let names = students.map(s => s.name);
document.write("<h2>All Student Names</h2>");
document.write(names.join(", "));

let passed = students.filter(s => s.marks >= 60);
document.write("<h2>Students with 60 or More Marks</h2>");

passed.forEach(s => {
    document.write("<p>" + s.name + " - " + s.marks + "</p>");
});

document.write("<h2>All Students and Marks</h2>");

students.forEach(s => {
    document.write("<p>" + s.name + " - " + s.marks + "</p>");
});

let total = students.reduce((sum, s) => sum + s.marks, 0);

document.write("<h2>Total Marks</h2>");
document.write(total);

let average = total / students.length;

document.write("<h2>Average Marks</h2>");
document.write(average);