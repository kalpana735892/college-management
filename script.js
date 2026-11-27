
let students = JSON.parse(localStorage.getItem("students")) || [
    { name: "Kalpana S", reg: "25582663" },
    { name: "Kalaiselvi G", reg: "25582662" },
    { name: "Karthika P", reg: "25582665" },
    { name: "Manimeghalai R", reg: "25582666" }
];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>
                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").textContent = students.length;
}

function addStudent() {
    const name = document.getElementById("name").value.trim();
    const reg = document.getElementById("reg").value.trim();

    if (name === "" || reg === "") {
        alert("Please enter student name and register number");
        return;
    }

    if (students.some(student => student.reg === reg)) {
        alert("Register number already exists");
        return;
    }

    students.push({ name, reg });
    saveStudents();
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("reg").value = "";

    alert("Student added successfully!");
}

function deleteStudent(index) {
    if (confirm("Do you want to delete this student?")) {
        students.splice(index, 1);
        saveStudents();
        displayStudents();
    }
}

displayStudents();
