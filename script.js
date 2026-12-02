
// =================================
// SRI SRNM POLYTECHNIC COLLEGE
// COLLEGE MANAGEMENT SYSTEM
// SCRIPT.JS
// =================================

// LOGIN DETAILS
const USERNAME = "kalpana";
const PASSWORD = "viji@123";

// DEFAULT STUDENTS
const defaultStudents = [
    { name: "Kalpana S", reg: "25582663", marks: 90, attendance: "Present" },
    { name: "Kalaiselvi G", reg: "25582662", marks: 80, attendance: "Present" },
    { name: "Karthika P", reg: "25582665", marks: 85, attendance: "Present" },
    { name: "Manimeghalai R", reg: "25582666", marks: 80, attendance: "Present" }
];

// LOAD DATA
let students = [];

try {
    const saved = JSON.parse(localStorage.getItem("students"));
    students = Array.isArray(saved) ? saved : defaultStudents;
} catch (error) {
    students = defaultStudents;
}

// CLEAN DATA
students = students.map(s => ({
    name: String(s.name || ""),
    reg: String(s.reg || ""),
    marks: Math.max(0, Math.min(100, Number(s.marks) || 0)),
    attendance: ["Present", "Absent"].includes(s.attendance)
        ? s.attendance : "Absent"
}));

// SAVE DATA
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// SAFE HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// GET ELEMENT
function get(id) {
    return document.getElementById(id);
}

// LOGIN
function login(event) {
    event.preventDefault();

    const username = get("username").value.trim();
    const password = get("password").value;
    const message = get("loginMessage");

    if (username === USERNAME && password === PASSWORD) {
        get("loginPage").style.display = "none";
        get("dashboardPage").style.display = "block";

        message.innerText = "";
        initializeApp();

        alert("Welcome to SRI SRNM Polytechnic College!");
    } else {
        message.innerText = "Invalid Username or Password!";
        message.style.color = "red";
    }
}

// LOGOUT
function logout() {
    if (confirm("Are you sure you want to logout?")) {
        get("dashboardPage").style.display = "none";
        get("loginPage").style.display = "flex";

        get("username").value = "";
        get("password").value = "";
        get("loginMessage").innerText = "";
    }
}

// GET AUTOMATIC RANK
function getStudentRanks() {
    const sorted = [...students].sort((a, b) => b.marks - a.marks);
    const ranks = new Map();

    let previousMarks = null;
    let rank = 0;

    sorted.forEach((student, index) => {
        if (student.marks !== previousMarks) {
            rank = index + 1;
        }

        ranks.set(student.reg, rank);
        previousMarks = student.marks;
    });

    return ranks;
}

// MEDAL
function getMedal(rank) {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return "";
}

// DISPLAY STUDENTS
function displayStudents() {
    const table = get("studentTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.reg)}</td>
                <td>
                    <button onclick="deleteStudent(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    displayStudentCards();
}

// INDIVIDUAL STUDENT CARDS
function displayStudentCards() {
    const container = get("studentCards");
    if (!container) return;

    container.innerHTML = "";

    const ranks = getStudentRanks();

    students.forEach(student => {
        const rank = ranks.get(student.reg);
        const percentage = student.marks;
        const attendanceColor =
            student.attendance === "Present" ? "green" : "red";

        container.innerHTML += `
            <div class="student-card">

                <h2>👩‍🎓 ${escapeHTML(student.name)}</h2>

                <h3>${getMedal(rank)} Rank ${rank}</h3>

                <hr>

                <h3>Details</h3>

                <p><strong>Register Number:</strong>
                    ${escapeHTML(student.reg)}
                </p>

                <p><strong>Marks:</strong>
                    ${student.marks} / 100
                </p>

                <p><strong>Percentage:</strong>
                    ${percentage}%
                </p>

                <p><strong>Attendance:</strong>
                    <span style="color:${attendanceColor}">
                        ${student.attendance}
                    </span>
                </p>

                <p><strong>Rank:</strong>
                    ${rank}
                </p>

            </div>
        `;
    });
}

// ADD STUDENT
function addStudent() {
    const name = get("name").value.trim();
    const reg = get("reg").value.trim();

    if (!name || !reg) {
        alert("Please enter student name and register number!");
        return;
    }

    if (students.some(s => s.reg === reg)) {
        alert("Register number already exists!");
        return;
    }

    students.push({
        name,
        reg,
        marks: 0,
        attendance: "Absent"
    });

    saveData();
    initializeApp();

    get("name").value = "";
    get("reg").value = "";

    alert("Student added successfully!");
}

// DELETE STUDENT
function deleteStudent(index) {
    if (!confirm("Do you want to delete this student?")) return;

    students.splice(index, 1);

    saveData();
    initializeApp();

    alert("Student deleted successfully!");
}

// SEARCH STUDENT
function searchStudent() {
    const search = get("searchStudent").value.toLowerCase();
    const table = get("studentTable");

    table.innerHTML = "";

    students.forEach((student, index) => {
        if (
            student.name.toLowerCase().includes(search) ||
            student.reg.toLowerCase().includes(search)
        ) {
            table.innerHTML += `
                <tr>
                    <td>${escapeHTML(student.name)}</td>
                    <td>${escapeHTML(student.reg)}</td>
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

// UPDATE DASHBOARD
function updateDashboard() {
    if (!get("total")) return;

    get("total").innerText = students.length;

    const present = students.filter(
        s => s.attendance === "Present"
    ).length;

    const absent = students.filter(
        s => s.attendance === "Absent"
    ).length;

    get("totalPresent").innerText = present;
    get("totalAbsent").innerText = absent;

    const percentage = students.length
        ? Math.round((present / students.length) * 100)
        : 0;

    get("attendancePercentage").innerText = percentage + "%";

    const sorted = [...students].sort(
        (a, b) => b.marks - a.marks
    );

    get("topRank").innerText =
        sorted.length ? sorted[0].name : "--";
}

// ENTER MARKS
function enterMarks() {
    const reg = get("marksReg").value.trim();
    const value = get("marksValue").value;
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

    get("marksReg").value = "";
    get("marksValue").value = "";

    alert("Marks saved successfully!");
}

// DISPLAY MARKS
function displayMarks() {
    const table = get("marksTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.reg)}</td>
                <td>${student.marks}</td>
            </tr>
        `;
    });
}

// MARK ATTENDANCE
function markAttendance() {
    const reg = get("attendanceReg").value.trim();
    const status = get("attendanceStatus").value;

    const student = students.find(s => s.reg === reg);

    if (!student) {
        alert("Student not found!");
        return;
    }

    student.attendance = status;

    saveData();
    initializeApp();

    get("attendanceReg").value = "";

    alert("Attendance saved successfully!");
}

// DISPLAY ATTENDANCE
function displayAttendance() {
    const table = get("attendanceTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.reg)}</td>
                <td>${student.attendance}</td>
            </tr>
        `;
    });
}

// DISPLAY RANKS
function displayRanks() {
    const table = get("rankTable");
    if (!table) return;

    table.innerHTML = "";

    const sorted = [...students].sort(
        (a, b) => b.marks - a.marks
    );

    const ranks = getStudentRanks();

    sorted.forEach(student => {
        const rank = ranks.get(student.reg);

        table.innerHTML += `
            <tr>
                <td>${getMedal(rank)} ${rank}</td>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.reg)}</td>
                <td>${student.marks}</td>
            </tr>
        `;
    });
}

// DISPLAY REPORTS
function displayReports() {
    const table = get("reportTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.reg)}</td>
                <td>${student.marks}</td>
                <td>${student.attendance}</td>
            </tr>
        `;
    });
}

// INITIALIZE APP
function initializeApp() {
    displayStudents();
    displayMarks();
    displayAttendance();
    displayRanks();
    displayReports();
    updateDashboard();
}

// INITIAL SAVE
saveData();
