
// ==================================
// COLLEGE MANAGEMENT SYSTEM
// ==================================

// Student Data
let students = JSON.parse(localStorage.getItem("students")) || [
    {
        name: "Kalpana S",
        reg: "25582663",
        marks: 0,
        attendance: "Present"
    },
    {
        name: "Kalaiselvi G",
        reg: "25582662",
        marks: 0,
        attendance: "Present"
    },
    {
        name: "Karthika P",
        reg: "25582665",
        marks: 0,
        attendance: "Absent"
    },
    {
        name: "Manimeghalai R",
        reg: "25582666",
        marks: 0,
        attendance: "Present"
    }
];

// ==================================
// SAVE DATA
// ==================================

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// ==================================
// DISPLAY STUDENTS
// ==================================

function displayStudents() {

    const table = document.getElementById("studentTable");

    if (!table) return;

    table.innerHTML = "";

    students.forEach((student, index) => {

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${student.marks}</td>
                <td>
                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    const total = document.getElementById("total");

    if (total) {
        total.textContent = students.length;
    }

    updateDashboard();
}

// ==================================
// ADD STUDENT
// ==================================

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
    displayAttendance();
    displayRanks();
    displayReports();

    document.getElementById("name").value = "";
    document.getElementById("reg").value = "";

    alert("Student added successfully!");
}

// ==================================
// DELETE STUDENT
// ==================================

function deleteStudent(index) {

    if (confirm("Are you sure you want to delete this student?")) {

        students.splice(index, 1);

        saveData();

        displayStudents();
        displayAttendance();
        displayRanks();
        displayReports();

        alert("Student deleted successfully!");
    }
}

// ==================================
// DASHBOARD
// ==================================

function updateDashboard() {

    const total = students.length;

    const present = students.filter(
        s => s.attendance === "Present"
    ).length;

    const percentage = total
        ? Math.round((present / total) * 100)
        : 0;

    const totalElement = document.getElementById("total");

    const attendanceElement =
        document.getElementById("attendancePercentage");

    if (totalElement) {
        totalElement.textContent = total;
    }

    if (attendanceElement) {
        attendanceElement.textContent = percentage + "%";
    }
}

// ==================================
// MARKS ENTRY
// ==================================

function enterMarks() {

    const reg = document.getElementById("marksReg").value.trim();

    const marksInput = document.getElementById("marksValue");

    const marks = Number(marksInput.value);

    const student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    if (
        marksInput.value === "" ||
        !Number.isFinite(marks) ||
        marks < 0 ||
        marks > 100
    ) {
        alert("Enter marks between 0 and 100");
        return;
    }

    student.marks = marks;

    saveData();

    displayStudents();
    displayRanks();
    displayReports();

    marksInput.value = "";

    alert("Marks saved successfully!");
}

// ==================================
// ATTENDANCE
// ==================================

function markAttendance() {

    const reg = document.getElementById("attendanceReg").value.trim();

    const status = document.getElementById("attendanceStatus").value;

    const student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    if (!["Present", "Absent"].includes(status)) {
        alert("Select a valid attendance status");
        return;
    }

    student.attendance = status;

    saveData();

    displayAttendance();
    displayStudents();
    displayReports();

    alert("Attendance saved successfully!");
}

// ==================================
// DISPLAY ATTENDANCE
// ==================================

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

// ==================================
// STUDENT RANK
// ==================================

function displayRanks() {

    const table = document.getElementById("rankTable");

    if (!table) return;

    const ranked = [...students].sort(
        (a, b) => Number(b.marks || 0) - Number(a.marks || 0)
    );

    table.innerHTML = "";

    let previousMarks = null;
    let currentRank = 0;

    ranked.forEach((student, index) => {

        const marks = Number(student.marks) || 0;

        if (marks !== previousMarks) {
            currentRank = index + 1;
        }

        previousMarks = marks;

        let medal = "";

        if (currentRank === 1) {
            medal = "🥇";
        } else if (currentRank === 2) {
            medal = "🥈";
        } else if (currentRank === 3) {
            medal = "🥉";
        }

        table.innerHTML += `
            <tr>
                <td>${medal} ${currentRank}</td>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${marks}/100</td>
            </tr>
        `;
    });
}

// ==================================
// REPORTS
// ==================================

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

// ==================================
// SEARCH STUDENT
// ==================================

function searchStudent() {

    const searchInput = document.getElementById("searchStudent");

    if (!searchInput) return;

    const search = searchInput.value.toLowerCase();

    const rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {

        row.style.display =
            row.textContent.toLowerCase().includes(search)
                ? ""
                : "none";
    });
}

// ==================================
// INITIALIZE APP
// ==================================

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

// ==================================
// START APPLICATION
// ==================================

initializeApp();
