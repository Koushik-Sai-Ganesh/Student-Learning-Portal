// ==========================
// Student JavaScript
// ==========================

/*
console.log("Student Learning Portal JavaScript loaded.");
alert("Welcome to the Student Learning Portal!");

let studentName = "KSG";
let age = 18;
const website = "StudentHub";

console.log(studentName);
console.log(age);
console.log(website);
*/

/*
// ==========================
// StudentHub
// Day 5 - Part 2
// ==========================

// String
let studentName = "KSG";

// Number
let age = 18;
let cgpa = 9.56;

// Boolean
let isStudent = true;

// Undefined
let branch;

// Null
let phoneNumber = null;

// Print values
console.log(studentName);
console.log(age);
console.log(cgpa);
console.log(isStudent);
console.log(branch);
console.log(phoneNumber);

// Check data types
console.log(typeof studentName);
console.log(typeof age);
console.log(typeof cgpa);
console.log(typeof isStudent);
console.log(typeof branch);
console.log(typeof phoneNumber);

// String concatenation
console.log("Student Name: " + studentName);

// Template literal
console.log(`My name is ${studentName}. I am ${age} years old. My CGPA is ${cgpa}.`);
*/

/*
// ==========================
// StudentHub
// Day 5 - Part 3
// ==========================

let javaMarks = 85;
let dsaMarks = 90;
let webMarks = 95;

// Calculate total marks
let totalMarks = javaMarks + dsaMarks + webMarks;
let avg = totalMarks / 3;

// Print total marks and average
console.log(`Total Marks: ${totalMarks}`);
console.log(`Average Marks: ${avg}`);

// Comparison
console.log(avg >= 90);

// Assignment
let attendance = 90;
attendance += 5;

console.log(`Your attendance is ${attendance}%`);

// Logical Operators
let isRegistered = true;
console.log(isRegistered && attendance >= 90);

// Increment
let assignments = 5;
assignments++;
console.log(assignments);

// Decrement
assignments--;
console.log(assignments);
*/

// ==========================
// Welcome Message
// ==========================

function showWelcome() {
    let studentName =
        document.getElementById("studentName").value;

    document.getElementById("welcomeMessage").innerHTML =
        `Welcome to StudentHub Mr/Mrs ${studentName}!`;
}

let welcomeButton = document.getElementById("welcomeBtn");
welcomeButton.addEventListener("click", showWelcome);

let msg = document.getElementById("welcomeMessage");

msg.style.color = "yellow";
msg.style.fontSize = "25px";
msg.style.fontWeight = "bold";

// ==========================
// Favorite Course
// ==========================

const showFavoriteCourse = () => {
    let favoriteCourse =
        document.getElementById("favoriteCourse").value;

    document.getElementById("favoriteCourseMessage").innerHTML =
        `Your favorite course is ${favoriteCourse}.`;
};

// ==========================
// Calculate Marks
// ==========================

const calculateTotal = () => {
    let java =
        Number(document.getElementById("javaMarks").value);

    let dsa =
        Number(document.getElementById("dsaMarks").value);

    let web =
        Number(document.getElementById("webMarks").value);

    let total = java + dsa + web;

    document.getElementById("totalMarksMessage").innerHTML =
        `Total Marks: ${total}`;
}

// ==========================
// Task Manager
// ==========================

let addButton = document.getElementById("addTaskBtn");
addButton.addEventListener("click", addTask);

function addTask() {
    let task = document.getElementById("taskInput").value;

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    let newTask = document.createElement("li");
    newTask.innerHTML = task;

    document.getElementById("taskList")
        .appendChild(newTask);

    document.getElementById("taskInput").value = "";
}

// ==========================
// Theme Change
// ==========================

let themeButton = document.getElementById("themeBtn");
themeButton.addEventListener("click", changeTheme);

function changeTheme() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
}

/*
let teacher = {
    name: "Teja",
    subject: "Java",
    experience: 5,
    salary: 50000000
};

console.log(teacher.name);
console.log(teacher.subject);
console.log(teacher.experience);
console.log(teacher.salary);

let course = {
    title: "Java",
    instructor: "Mani",
    duration: "8 AM to 10 AM",
    price: 500
};

console.log(course.title);
console.log(course.price);

course.price = 250;
console.log(course.price);

course.rating = 5;
console.log(course.rating);

console.log(course.duration);

delete course.duration;
console.log(course.duration);

let laptop = {
    brand: "KSG",
    processor: "13th Gen Intel Core i7-1355U",
    ram: "16 GB RAM",
    storage: "477 GB",
    price: 900000
};

console.log(laptop);

laptop.price = 850000;
console.log(laptop.price);

laptop.color = "Yellow";
console.log(laptop.color);

delete laptop.storage;
console.log(laptop);

let subjects = [
    "Java",
    "DSA",
    "HTML",
    "CSS",
    "JavaScript"
];

console.log(subjects);
console.log(subjects[0]);
console.log(subjects[4]);

subjects[2] = "Python";

console.log(subjects);
console.log(subjects.length);
*/

// ==========================
// Teachers Array
// ==========================

let teachers = [
    {
        name: "Koushik",
        subject: "Maths",
        experience: 5
    },
    {
        name: "Sai",
        subject: "Physics",
        experience: 4
    },
    {
        name: "Ganesh",
        subject: "Chemistry",
        experience: 4
    }
];

console.log(teachers);
console.log(teachers[0].name);
console.log(teachers[1].subject);

teachers[teachers.length - 1].experience = 5;

teachers.push({
    name: "Balu",
    subject: "Arts",
    experience: 4
});

console.log(teachers);

// ==========================
// Student Registration
// ==========================

// Load students from Local Storage
let students =
JSON.parse(localStorage.getItem("students")) || [];

let registerButton =
document.getElementById("registerBtn");

registerButton.addEventListener(
    "click",
    registerStudent
);

// Register Student
function registerStudent() {

    let name =
    document.getElementById("studentNameInput")
    .value.trim();

    let branch =
    document.getElementById("studentBranchInput")
    .value.trim();

    let cgpa =
    Number(
        document.getElementById("studentCgpaInput")
        .value
    );

    // Validation

    if (name === "") {

        alert("Enter Name");

        return;
    }

    if (branch === "") {

        alert("Enter Branch");

        return;
    }

    if (isNaN(cgpa)) {

        alert("Enter CGPA");

        return;
    }

    if (cgpa < 0 || cgpa > 10) {

        alert("CGPA should be between 0 and 10");

        return;
    }

    let student = {

        name: name,

        branch: branch,

        cgpa: cgpa

    };

    students.push(student);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();

    // Clear Inputs

    document.getElementById("studentNameInput").value = "";

    document.getElementById("studentBranchInput").value = "";

    document.getElementById("studentCgpaInput").value = "";

}

// ==========================
// Display Students
// ==========================

function displayStudents() {

    let list =
    document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {

        let grade = "";

        if (student.cgpa >= 9) {

            grade = "Excellent";

        } else if (student.cgpa >= 8) {

            grade = "Very Good";

        } else if (student.cgpa >= 7) {

            grade = "Good";

        } else {

            grade = "Needs Improvement";

        }

        let li =
        document.createElement("li");

        li.innerHTML = `
        ${student.name} |
        ${student.branch} |
        CGPA: ${student.cgpa} |
        ${grade}

        <button onclick="editStudent(${index})">
        Edit
        </button>

        <button onclick="deleteStudent(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);

    });

}

// ==========================
// Edit Student
// ==========================

function editStudent(index) {

    let student = students[index];

    student.name =
    prompt("Enter Name", student.name);

    student.branch =
    prompt("Enter Branch", student.branch);

    student.cgpa =
    Number(
        prompt("Enter CGPA", student.cgpa)
    );

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();

}

// ==========================
// Delete Student
// ==========================

function deleteStudent(index) {

    let answer =
    confirm("Delete this student?");

    if (answer) {

        students.splice(index, 1);

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

        displayStudents();

    }

}

// ==========================
// Show Students on Page Load
// ==========================

displayStudents();

// ==========================
// Search Student
// ==========================

function searchStudent(){

    let keyword =
    document.getElementById("searchStudent")
    .value.toLowerCase();

    let list =
    document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student,index){

        if(
            student.name
            .toLowerCase()
            .includes(keyword)
        ){

            let grade = "";

if (student.cgpa >= 9) {

    grade = "Excellent";

} else if (student.cgpa >= 8) {

    grade = "Very Good";

} else if (student.cgpa >= 7) {

    grade = "Good";

} else {

    grade = "Needs Improvement";

}

li.innerHTML = `
${student.name} |
${student.branch} |
CGPA : ${student.cgpa} |
${grade}

<button onclick="editStudent(${index})">
Edit
</button>

<button onclick="deleteStudent(${index})">
Delete
</button>
`;

            list.appendChild(li);

        }

    });

}

let searchBox =
document.getElementById("searchStudent");

searchBox.addEventListener(
    "keyup",
    searchStudent
);

// ==========================
// DOM Practice
// ==========================

let title = document.getElementById("title");

console.log(title);

function showAnnouncement() {
    document.getElementById("announcement").innerHTML =
        "🎉 Congratulations! New Java Course Added.";
}

function highlightCourse() {
    let course = document.getElementById("courseTitle");

    course.style.color = "cyan";
    course.style.backgroundColor = "#1e293b";
    course.style.padding = "15px";
    course.style.borderRadius = "10px";
    course.style.textAlign = "center";
}

let message =
document.getElementById("message");

message.addEventListener("input", function(){

let total =
message.value.length;

document.getElementById("count").innerHTML =
`Characters : ${total}`;

});

function sortByName(){

    students.sort(function(a,b){

        return a.name.localeCompare(b.name);

    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();

}

function sortByCgpa(){

    students.sort(function(a,b){

        return b.cgpa - a.cgpa;

    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();

}

function clearStudents(){

    let answer =
    confirm(
        "Delete all students?"
    );

    if(answer){

        students = [];

        localStorage.removeItem("students");

        displayStudents();

    }

}