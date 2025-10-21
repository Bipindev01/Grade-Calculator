// Grade Calculator Program

// Get marks for 5 subjects from the user
let mark1 = Number(prompt("Enter marks for Subject 1:"));
let mark2 = Number(prompt("Enter marks for Subject 2:"));
let mark3 = Number(prompt("Enter marks for Subject 3:"));
let mark4 = Number(prompt("Enter marks for Subject 4:"));
let mark5 = Number(prompt("Enter marks for Subject 5:"));

// Calculate total marks
let total = mark1 + mark2 + mark3 + mark4 + mark5;

// Calculate average marks
let average = total / 5;

// Determine grade
let grade;

if (average >= 90) {
  grade = "A+";
} else if (average >= 80) {
  grade = "A";
} else if (average >= 70) {
  grade = "B";
} else if (average >= 60) {
  grade = "C";
} else if (average >= 50) {
  grade = "D";
} else {
  grade = "F";
}

// Display result
alert("Total Marks: " + total +
      "\nAverage Marks: " + average.toFixed(2) +
      "\nGrade: " + grade);
