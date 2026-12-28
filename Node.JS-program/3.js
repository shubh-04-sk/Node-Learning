//  Write 3 functions using `map`, `filter`, and `reduce` on a sample array of student objects (e.g. filter students who passed, get average marks)

const students = [
  { name: "Rahul", marks: 85 },
  { name: "Priya", marks: 45 },
  { name: "Amit", marks: 72 },
  { name: "Neha", marks: 90 },
  { name: "Jay", marks: 30 },
];

// 1. MAP: Get all student names
function getStudentNames(students) {
  return students.map((student) => student.name);
}

// 2. FILTER: Get students who passed (marks >= 50)
function getPassedStudents(students) {
  return students.filter((student) => student.marks >= 50);
}

// 3. REDUCE: Calculate average marks
function getAverageMarks(students) {
  const totalMarks = students.reduce((total, student) => {
    return total + student.marks;
  }, 0);

  return totalMarks / students.length;
}

console.log(getStudentNames(students));
console.log(getPassedStudents(students));
console.log(getAverageMarks(students));
