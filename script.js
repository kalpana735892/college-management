
// =================================
// LMS TICK - COLLEGE MANAGEMENT
// SCRIPT.JS
// =================================

// LOGIN DETAILS
const USERNAME = "kalpana";
const PASSWORD = "viji@123";

// DEFAULT STUDENT DETAILS
const defaultStudents = [
    {
        name: "Kalpana S",
        reg: "25582663",
        marks: 90,
        attendance: "Present"
    },
    {
        name: "Kalaiselvi G",
        reg: "25582662",
        marks: 80,
        attendance: "Present"
    },
    {
        name: "Karthika P",
        reg: "25582665",
        marks: 85,
        attendance: "Present"
    },
    {
        name: "Manimeghalai R",
        reg: "25582666",
        marks: 0,
        attendance: "Absent"
    }
];

// LOAD STUDENT DATA
let students;

try {
    students = JSON.parse(localStorage.getItem("students"));
} catch (error) {
    students = null;
}

if (!Array.isArray(students)) {
    students = defaultStudents;
}

// FIX OLD DATA
students = students.map(student => ({
    name: student.name || "",
    reg: String(student.reg || ""),
    marks: Number.isFinite(Number(student.marks))
        ? Number(student.marks) : 0,
    attendance: ["Present", "Absent"].includes(student.attendance)
        ? student.attendance : "Absent"
}));

// SAVE DATA
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// =================================
// LOGIN
// =================================

function login(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const message = document.getElementById("loginMessage");

    if (username === USERNAME && password === PASSWORD) {

        document.getElementById("loginPage").style.display = "none";

        document.getElementById("dashboardPage").style.display = "block";

        message.innerText = "";

        initializeApp();

        alert("Login Successful! Welcome to LMS TICK.");

    } else {
        message.innerText = "Invalid Username or Password!";
        message.style.color = "red";
    }
}

// =================================
// LOGOUT
// =================================

function logout() {

    if (confirm("Are you sure you want to logout?")) {

        document.getElementById("dashboardPage").style.display = "none";

        document.getElementById("loginPage").style.display = "flex";

        document.getElementById("username").value = "";
        document.getElementById("password").value = "";

        document.getElementById("loginMessage").innerText = "";

    }
}

// =================================
// DISPLAY STUDENTS
// =================================

function displayStudents() {

    const table = document.getElementById("studentTable");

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

// =================================
// ADD STUDENT
// =================================

function addStudent() {

    const name = document.getElementById("name").value.trim();

    const reg = document.getElementById("reg").value.trim();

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

    initializeApp();

    document.getElementById("name").value = "";
    document.getElementById("reg").value = "";

    alert("Student added successfully!");
}

// =================================
// DELETE STUDENT
// =================================

function deleteStudent(index) {

    if (confirm("Do you want to delete this student?")) {

        students.splice(index, 1);

        saveData();

        initializeApp();

        alert("Student deleted successfully!");

    }
}

// =================================
// SEARCH STUDENT
// =================================

function searchStudent() {

    const searchBox = document.getElementById("searchStudent");

    const table = document.getElementById("studentTable");

    if (!searchBox || !table) return;

    const search = searchBox.value.toLowerCase();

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

// =================================
// UPDATE DASHBOARD
// =================================

function updateDashboard() {

    const total = document.getElementById("total");

    if (total) {
        total.innerText = students.length;
    }

    const present = students.filter(
        s => s.attendance === "Present"
    ).length;

    const absent = students.filter(
        s => s.attendance === "Absent"
    ).length;

    const totalPresent = document.getElementById("totalPresent");

    const totalAbsent = document.getElementById("totalAbsent");

    if (totalPresent) totalPresent.innerText = present;

    if (totalAbsent) totalAbsent.innerText = absent;

    const percentage = students.length > 0
        ? Math.round((present / students.length) * 100)
        : 0;

    const attendance = document.getElementById("attendancePercentage");

    if (attendance) {
        attendance.innerText = percentage + "%";
    }

    const topRank = document.getElementById("topRank");

    if (topRank) {

        const sorted = [...students].sort(
            (a, b) => b.marks - a.marks
        );

        topRank.innerText = sorted.length > 0
            ? sorted[0].name
            : "--";

    }

}

// =================================
// ENTER MARKS
// =================================

function enterMarks() {

    const reg = document.getElementById("marksReg").value.trim();

    const value = document.getElementById("marksValue").value;

    const marks = Number(value);

    const student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    if (
        value === "" ||
        !Number.isFinite(marks) ||
        marks < 0 ||
        marks > 100
    ) {
        alert("Enter marks between 0 and 100!");
        return;
    }

    student.marks = marks;

    saveData();

    initializeApp();

    document.getElementById("marksReg").value = "";

    document.getElementById("marksValue").value = "";

    alert("Marks saved successfully!");

}

// =================================
// DISPLAY MARKS
// =================================

function displayMarks() {

    const table = document.getElementById("marksTable");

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

// =================================
// MARK ATTENDANCE
// =================================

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

    initializeApp();

    document.getElementById("attendanceReg").value = "";

    alert("Attendance saved successfully!");

}

// =================================
// DISPLAY ATTENDANCE
// =================================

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

}

// =================================
// DISPLAY STUDENT RANK
// =================================

function displayRanks() {

    const table = document.getElementById("rankTable");

    if (!table) return;

    const sorted = [...students].sort(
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

        const medal = currentRank === 1 ? "🥇" :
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

// =================================
// DISPLAY REPORTS
// =================================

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

// =================================
// INITIALIZE APPLICATION
// =================================

function initializeApp() {

    displayStudents();

    displayMarks();

    displayAttendance();

    displayRanks();

    displayReports();

    updateDashboard();

}

// =================================
// START APPLICATION
// =================================

saveData();

initializeApp();
