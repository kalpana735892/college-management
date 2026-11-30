
// ===================================
// COLLEGE MANAGEMENT SYSTEM
// ===================================

// DEFAULT STUDENTS

let defaultStudents = [
    {
        name: "Kalpana S",
        reg: "25582663",
        marks: 95,
        attendance: "Present"
    },
    {
        name: "Kalaiselvi G",
        reg: "25582662",
        marks: 88,
        attendance: "Present"
    },
    {
        name: "Karthika P",
        reg: "25582665",
        marks: 92,
        attendance: "Absent"
    },
    {
        name: "Manimeghalai R",
        reg: "25582666",
        marks: 85,
        attendance: "Present"
    }
];

// LOAD STUDENTS

let students = JSON.parse(localStorage.getItem("students"));

if (!Array.isArray(students)) {
    students = defaultStudents;
    localStorage.setItem("students", JSON.stringify(students));
}

// SAVE DATA

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// DISPLAY STUDENTS

function displayStudents() {

    let table = document.getElementById("studentTable");

    if (!table) return;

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

    updateDashboard();
}

// ADD STUDENT

function addStudent() {

    let name = document.getElementById("name").value.trim();
    let reg = document.getElementById("reg").value.trim();

    if (name === "" || reg === "") {
        alert("Please enter student details!");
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
        attendance: "Absent"
    });

    saveData();

    displayStudents();
    displayMarks();
    displayAttendance();
    displayRanks();
    displayReports();

    document.getElementById("name").value = "";
    document.getElementById("reg").value = "";

    alert("Student added successfully!");
}

// DELETE STUDENT

function deleteStudent(index) {

    if (confirm("Do you want to delete this student?")) {

        students.splice(index, 1);

        saveData();

        displayStudents();
        displayMarks();
        displayAttendance();
        displayRanks();
        displayReports();

        alert("Student deleted successfully!");
    }
}

// SEARCH STUDENT

function searchStudent() {

    let search = document.getElementById("searchStudent")
        .value.toLowerCase();

    let table = document.getElementById("studentTable");

    if (!table) return;

    table.innerHTML = "";

    students.forEach((student, index) => {

        if (
            student.name.toLowerCase().includes(search) ||
            student.reg.includes(search)
        ) {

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
        }

    });
}

// DASHBOARD UPDATE

function updateDashboard() {

    // TOTAL STUDENTS

    let total = document.getElementById("total");

    if (total) {
        total.innerText = students.length;
    }

    // TOTAL PRESENT

    let present = students.filter(
        s => s.attendance === "Present"
    ).length;

    let totalPresent = document.getElementById("totalPresent");

    if (totalPresent) {
        totalPresent.innerText = present;
    }

    // TOTAL ABSENT

    let absent = students.filter(
        s => s.attendance === "Absent"
    ).length;

    let totalAbsent = document.getElementById("totalAbsent");

    if (totalAbsent) {
        totalAbsent.innerText = absent;
    }

    // ATTENDANCE PERCENTAGE

    let percentage = students.length > 0
        ? Math.round((present / students.length) * 100)
        : 0;

    let attendance = document.getElementById("attendancePercentage");

    if (attendance) {
        attendance.innerText = percentage + "%";
    }

    // TOP STUDENT

    let topRank = document.getElementById("topRank");

    if (topRank) {

        let sorted = [...students].sort(
            (a, b) => b.marks - a.marks
        );

        topRank.innerText =
            sorted.length > 0 ? sorted[0].name : "--";
    }
}

// MARKS ENTRY

function enterMarks() {

    let reg = document.getElementById("marksReg").value.trim();

    let value = document.getElementById("marksValue").value;

    let marks = Number(value);

    let student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    if (value === "" || marks < 0 || marks > 100) {
        alert("Enter marks between 0 and 100!");
        return;
    }

    student.marks = marks;

    saveData();

    displayMarks();
    displayRanks();
    displayReports();
    updateDashboard();

    document.getElementById("marksReg").value = "";
    document.getElementById("marksValue").value = "";

    alert("Marks saved successfully!");
}

// DISPLAY MARKS

function displayMarks() {

    let table = document.getElementById("marksTable");

    if (!table) return;

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${student.marks}</td>
            </tr>
        `;

    });
}

// MARK ATTENDANCE

function markAttendance() {

    let reg = document.getElementById("attendanceReg").value.trim();

    let status = document.getElementById("attendanceStatus").value;

    let student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    student.attendance = status;

    saveData();

    displayAttendance();
    displayReports();
    updateDashboard();

    document.getElementById("attendanceReg").value = "";

    alert("Attendance saved successfully!");
}

// DISPLAY ATTENDANCE

function displayAttendance() {

    let table = document.getElementById("attendanceTable");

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
}

// STUDENT RANK

function displayRanks() {

    let table = document.getElementById("rankTable");

    if (!table) return;

    let sorted = [...students].sort(
        (a, b) => b.marks - a.marks
    );

    table.innerHTML = "";

    let previousMarks = null;
    let currentRank = 0;

    sorted.forEach((student, index) => {

        if (student.marks !== previousMarks) {
            currentRank = index + 1;
        }

        previousMarks = student.marks;

        let medal = currentRank === 1 ? "🥇" :
                    currentRank === 2 ? "🥈" :
                    currentRank === 3 ? "🥉" : "";

        table.innerHTML += `
            <tr>
                <td>${medal} ${currentRank}</td>
                <td>${student.name}</td>
                <td>${student.reg}</td>
                <td>${student.marks}</td>
            </tr>
        `;

    });
}

// STUDENT REPORTS

function displayReports() {

    let table = document.getElementById("reportTable");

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

// INITIALIZE APPLICATION

function initializeApp() {

    displayStudents();
    displayMarks();
    displayAttendance();
    displayRanks();
    displayReports();
    updateDashboard();

}

// START APPLICATION

initializeApp();
