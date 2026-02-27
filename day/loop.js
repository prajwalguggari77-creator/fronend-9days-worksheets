let students = [
  {name: "prajwal", marks: 85},
  {name: "sankett", marks: 40},
  {name: "malik", marks: 90}
];

let passedStudents = students.filter(student => student.marks >= 50);

console.log(passedStudents);