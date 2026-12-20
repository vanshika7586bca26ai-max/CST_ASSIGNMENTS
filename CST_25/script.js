alert("Welcome to Student Academic Dashboard!");

document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let choice = confirm("Do you want to calculate performance?");

    if (!choice) {
        return;
    }

    let name = document.getElementById("name").value;
    let id = document.getElementById("id").value;
    let course = document.getElementById("course").value;

    let gender = document.querySelector('input[name="gender"]:checked');

    if (!gender) {
        alert("Please select gender");
        return;
    }

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);

    if (m1 < 0 || m1 > 100 ||
        m2 < 0 || m2 > 100 ||
        m3 < 0 || m3 > 100) {

        document.getElementById("result").innerHTML =
        "Invalid marks! Enter marks between 0 and 100.";

        return;
    }

    let subjects = document.querySelectorAll(
        'input[type="checkbox"]:checked'
    );

    let total = m1 + m2 + m3;
    let average = total / 3;

    let passed = m1 >= 40 && m2 >= 40 && m3 >= 40;

    let grade;

    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    let eligibility = passed ? "Eligible" : "Not Eligible";

    let studentName = prompt("Enter Student Name:", name);

    if (studentName === null || studentName.trim() === "") {
        alert("Please enter name");
        return;
    }

    document.getElementById("result").innerHTML =

    "<h2>Student Performance Result</h2>" +
    "Name: " + studentName + "<br>" +
    "ID: " + id + "<br>" +
    "Course: " + course + "<br>" +
    "Gender: " + gender.value + "<br>" +
    "Subjects: " + Array.from(subjects).map(s => s.value).join(", ") + "<br>" +
    "Python Marks: " + m1 + "<br>" +
    "Maths Marks: " + m2 + "<br>" +
    "Computer Science Marks: " + m3 + "<br>" +
    "Total Marks: " + total + "/300<br>" +
    "Average: " + average.toFixed(2) + "<br>" +
    "Grade: " + grade + "<br>" +
    "Result: " + (passed ? "Pass" : "Fail") + "<br>" +
    "Semester Eligibility: " + eligibility;

});