// Student Score Management System

// 1. Array of student objects
let students = [
  { name: "Sheriff", score: 85, department: "Mathematics" },
  { name: "Musa", score: 45, department: "Software Engineering" },
  { name: "Inibong", score: 72, department: "Information Technology" },
  { name: "Kayode", score: 38, department: "Computer Science" },
  { name: "Fatima", score: 91, department: "Software Engineering" }
];

// 4. Functions
function calculateAverage(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total += list[i].score;
  }
  return total / list.length;
}

function displayStudent(student) {
  // 2. Conditional statement
  let status;
  if (student.score >= 50) {
    status = "Passed";
  } else {
    status = "Failed";
  }
  console.log(
    `Name: ${student.name} | Score: ${student.score} | Department: ${student.department} | Status: ${status}`
  );
}

// 5. Array methods
// push() - add a new student
students.push({ name: "Chidi", score: 60, department: "Information Technology" });

// filter() - students who passed / failed
let passedStudents = students.filter(function (student) {
  return student.score >= 50;
});
let failedStudents = students.filter(function (student) {
  return student.score < 50;
});

// map() - array of names only
let studentNames = students.map(function (student) {
  return student.name;
});

// 6. Display results

// 3. Loop through all students
console.log("===== ALL STUDENTS AND THEIR SCORES =====");
for (let i = 0; i < students.length; i++) {
  displayStudent(students[i]);
}

console.log("\n===== STUDENTS WHO PASSED =====");
passedStudents.forEach(function (s) {
  console.log(`${s.name} - ${s.score}`);
});

console.log("\n===== STUDENTS WHO FAILED =====");
failedStudents.forEach(function (s) {
  console.log(`${s.name} - ${s.score}`);
});

console.log("\n===== CLASS AVERAGE =====");
console.log("Average score: " + calculateAverage(students).toFixed(2));

console.log("\n===== STUDENT NAMES =====");
console.log(studentNames);
