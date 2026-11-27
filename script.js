
let students = JSON.parse(localStorage.getItem("students")) || [
    { name: "Kalpana S", reg: "25582663", marks: 0, attendance: "Present" },
    { name: "Kalaiselvi G", reg: "25582662", marks: 0, attendance: "Present" },
    { name: "Karthika P", reg: "25582665", marks: 0, attendance: "Absent" },
    { name: "Manimeghalai R", reg: "25582666", marks: 0, attendance: "Present" }
];

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    const table = document.getElementById("studentTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${student.marks || 0}</td>
                <td>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    const total = document.getElementById("total");
    if (total) total.textContent = students.length;

    updateDashboard();
}

function addStudent() {
    const name = document.getElementById("name").value.trim();
    const reg = document.getElementById("reg").value.trim();

    if (!name || !reg) {
        alert("Please enter student name and register number");
        return;
    }

    if (students.some(s => s.reg === reg)) {
        alert("Register number already exists!");
        return;
    }

    students.push({
        name: name,
        reg: reg,
        marks: 0,
        attendance: "Present"
    });

    saveData();
    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("reg").value = "";

    alert("Student added successfully!");
}

function deleteStudent(index) {
    if (confirm("Delete this student?")) {
        students.splice(index, 1);
        saveData();
        displayStudents();
    }
}

function updateDashboard() {
    const total = students.length;
    const present = students.filter(s => s.attendance === "Present").length;
    const percentage = total ? Math.round(present / total * 100) : 0;

    const totalElement = document.getElementById("total");
    const attendanceElement = document.getElementById("attendancePercentage");

    if (totalElement) totalElement.textContent = total;
    if (attendanceElement) attendanceElement.textContent = percentage + "%";
}

function enterMarks() {
    const reg = document.getElementById("marksReg").value.trim();
    const marks = Number(document.getElementById("marksValue").value);

    const student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    if (!Number.isFinite(marks) || marks < 0 || marks > 100 ||
        document.getElementById("marksValue").value === "") {
        alert("Enter marks between 0 and 100");
        return;
    }

    student.marks = marks;
    saveData();
    displayStudents();
    displayRanks();

    alert("Marks saved successfully!");
}

function markAttendance() {
    const reg = document.getElementById("attendanceReg").value.trim();
    const status = document.getElementById("attendanceStatus").value;

    const student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    student.attendance = status;
    saveData();
    displayStudents();
    displayAttendance();

    alert("Attendance saved successfully!");
}

function displayAttendance() {
    const table = document.getElementById("attendanceTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${student.attendance}</td>
            </tr>
        `;
    });

    updateDashboard();
}

function displayRanks() {
    const table = document.getElementById("rankTable");
    if (!table) return;

    const ranked = [...students].sort((a, b) => b.marks - a.marks);

    table.innerHTML = "";

    ranked.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${student.marks}</td>
            </tr>
        `;
    });
}

function displayReports() {
    const table = document.getElementById("reportTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${student.marks}</td>
                <td>${student.attendance}</td>
            </tr>
        `;
    });
}

function searchStudent() {
    const search = document.getElementById("searchStudent").value.toLowerCase();
    const rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(search)
            ? ""
            : "none";
    });
}

function initializeApp() {
    students = students.map(student => ({
        ...student,
        marks: Number(student.marks) || 0,
        attendance: student.attendance || "Present"
    }));

    saveData();
    displayStudents();
    displayAttendance();
    displayRanks();
    displayReports();
}

initializeApp();
