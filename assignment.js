
// Task 1: Student Details Program


let studentName = "Abhivridh";
let age = 23;
let mark = 85;
let isPassed = true;

console.log("Student Name:", studentName);
console.log("Age:", age);
console.log("Mark:", mark);
console.log("Is Passed:", isPassed);



// Task 2: Voting Eligibility


let voterAge = 19;

if (voterAge >= 18) {
    console.log("Eligible to Vote");
} else {
    console.log("Not Eligible to Vote");
}



// Task 3: Even or Odd Number

let number = 7;

if (number % 2 === 0) {
    console.log(number + " is Even");
} else {
    console.log(number + " is Odd");
}
// Task 4: Grade Checker
let marks = 67;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}
let fullName = "abel";
let userAge = 21;
let isStudent = true;
let address;
let phoneNumber = null;
console.log("Name:", fullName);
console.log("Age:", userAge);
console.log("Is Student:", isStudent);
console.log("Address:", address);
console.log("Phone Number:", phoneNumber);

// Bonus Task


let studentPassed = true;
let attendance = 80;

if (studentPassed && attendance > 75) {
    console.log("Eligible for Exam");
} else {
    console.log("Not Eligible");
}