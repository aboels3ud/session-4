// ===== Session 04 - Exercise 3 =====
// Create an array of student objects and loop through them

const students = [
  { name: "Ahmed", grade: 90 },
  { name: "Sara", grade: 75 },
  { name: "Mohamed", grade: 85 },
  { name: "Nour", grade: 60 },
  { name: "Ali", grade: 95 },
];

function getLetterGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

// Print all students with their grade letters
students.forEach(function (student) {
  const letter = getLetterGrade(student.grade);
  console.log(`${student.name}: ${student.grade} → ${letter}`);
});

// Find the highest score
const topStudent = students.reduce(function (best, current) {
  return current.grade > best.grade ? current : best;
});

console.log("\nTop student:", topStudent.name, "with", topStudent.grade);
