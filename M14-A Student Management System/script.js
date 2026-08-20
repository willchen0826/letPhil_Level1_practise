// init student array
const students = [];

// add student
function addStudent(name, grade) {
    students.push({
        name,
        grade,
    })
}

// remove student 
function removeStudent(name) {
    const index = students.findIndex(student => student.name === name);
    if(index !== -1) {
        students.splice(index, 1);
        console.log(name, 'has been removed');
    } else {
        console.log(name, "was not found");
    }
}

// function to filter students
function filterTopStudents(minGrade) {
    return students.filter(student => student.grade >= minGrade);
}

// function to map students in formatted list
function formatStudentList() {
    return students.map(student => `${student.name} - Grade: ${student.grade}`);
}

// add students
addStudent("Alice", 85);
addStudent("Blice", 95);
addStudent("Clice", 80);
addStudent("Dlice", 5);
addStudent("Glice", 65);

console.log("students =", students);
console.log(formatStudentList());

removeStudent("Blice");

console.log("Student List: ");
console.log(formatStudentList());

console.log("Students with grade >= 80");
console.log(filterTopStudents(80));