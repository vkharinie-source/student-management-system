let allStudents = [];

async function loadStudents() {
  const tableBody = document.getElementById("studentTableBody");
  if (!tableBody) return;

  try {
    const response = await fetch("http://localhost:5000/students");
    const students = await response.json();

    allStudents = students;
    displayStudents(allStudents);
    updateStats(allStudents);
    updateRecentActivity(allStudents);
  } catch (error) {
    console.error("Error fetching students:", error);
    tableBody.innerHTML = `<tr><td colspan="9">Failed to load students</td></tr>`;
  }
}

function displayStudents(students) {
  const tableBody = document.getElementById("studentTableBody");
  if (!tableBody) return;

  tableBody.innerHTML = "";

  if (students.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="9">No students found</td></tr>`;
    return;
  }

  students.forEach((student) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name || ""}</td>
      <td>${student.roll_no || ""}</td>
      <td>${student.dob || ""}</td>
      <td>${student.mobile_no || ""}</td>
      <td>${student.quota || ""}</td>
      <td>${student.community_no || ""}</td>
      <td><a class="view-btn" href="profile.html?id=${student._id}">View</a></td>
      <td><button class="edit-btn" onclick="editStudent('${student._id}')">Edit</button></td>
      <td><button class="delete-btn" onclick="deleteStudent('${student._id}')">Delete</button></td>
    `;

    tableBody.appendChild(row);
  });
}

function updateStats(students) {
  const totalStudents = document.getElementById("totalStudents");
  const gqCount = document.getElementById("gqCount");
  const mqCount = document.getElementById("mqCount");

  if (totalStudents) totalStudents.textContent = students.length;

  const gq = students.filter((s) => (s.quota || "").toUpperCase() === "GQ").length;
  const mq = students.filter((s) => (s.quota || "").toUpperCase() === "MQ").length;

  if (gqCount) gqCount.textContent = gq;
  if (mqCount) mqCount.textContent = mq;
}

function updateRecentActivity(students) {
  const activityBox = document.getElementById("recentActivity");
  if (!activityBox) return;

  activityBox.innerHTML = "";

  const recent = students.slice(-5).reverse();

  if (recent.length === 0) {
    activityBox.innerHTML = `
      <div class="activity-item">
        <div class="activity-badge">0</div>
        <div>
          <h4>No Students</h4>
          <p>No recent activity</p>
        </div>
      </div>
    `;
    return;
  }

  recent.forEach((student, index) => {
    const item = document.createElement("div");
    item.className = "activity-item";
    item.innerHTML = `
      <div class="activity-badge">${index + 1}</div>
      <div>
        <h4>${student.name || "Student"}</h4>
        <p>${student.roll_no || "No Roll Number"}</p>
      </div>
    `;
    activityBox.appendChild(item);
  });
}

function setupSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase().trim();

    const filteredStudents = allStudents.filter((student) => {
      const name = (student.name || "").toLowerCase();
      const rollNo = (student.roll_no || "").toLowerCase();
      return name.includes(value) || rollNo.includes(value);
    });

    displayStudents(filteredStudents);
  });
}

function setupFormToggle() {
  const showFormBtn = document.getElementById("showFormBtn");
  const formContainer = document.getElementById("formContainer");
  if (!showFormBtn || !formContainer) return;

  showFormBtn.addEventListener("click", () => {
    clearForm();
    formContainer.style.display =
      formContainer.style.display === "none" ? "block" : "none";
  });
}

function setupStudentForm() {
  const studentForm = document.getElementById("studentForm");
  if (!studentForm) return;

  studentForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const editId = document.getElementById("editStudentId").value;

    const studentData = {
      name: document.getElementById("name").value,
      roll_no: document.getElementById("roll_no").value,
      dob: document.getElementById("dob").value,
      mobile_no: document.getElementById("mobile_no").value,
      quota: document.getElementById("quota").value,
      community_no: document.getElementById("community_no").value
    };

    try {
      let response;

      if (editId) {
        response = await fetch(`http://localhost:5000/students/${editId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(studentData)
        });
      } else {
        response = await fetch("http://localhost:5000/students", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(studentData)
        });
      }

      const data = await response.json();
      alert(data.message || (editId ? "Student updated successfully" : "Student added successfully"));

      clearForm();
      document.getElementById("formContainer").style.display = "none";
      loadStudents();
    } catch (error) {
      console.error("Error saving student:", error);
      alert("Failed to save student");
    }
  });
}

function editStudent(id) {
  const student = allStudents.find((s) => s._id === id);
  if (!student) return;

  document.getElementById("editStudentId").value = student._id || "";
  document.getElementById("name").value = student.name || "";
  document.getElementById("roll_no").value = student.roll_no || "";
  document.getElementById("dob").value = student.dob || "";
  document.getElementById("mobile_no").value = student.mobile_no || "";
  document.getElementById("quota").value = student.quota || "";
  document.getElementById("community_no").value = student.community_no || "";

  document.getElementById("formTitle").textContent = "Edit Student";
  document.getElementById("saveBtn").textContent = "Update Student";
  document.getElementById("formContainer").style.display = "block";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function clearForm() {
  document.getElementById("editStudentId").value = "";
  document.getElementById("studentForm").reset();
  document.getElementById("formTitle").textContent = "Add Student";
  document.getElementById("saveBtn").textContent = "Save Student";
}

async function deleteStudent(id) {
  const confirmDelete = confirm("Are you sure you want to delete this student?");
  if (!confirmDelete) return;

  try {
    const response = await fetch(`http://localhost:5000/students/${id}`, {
      method: "DELETE"
    });

    const data = await response.json();
    alert(data.message || "Student deleted");
    loadStudents();
  } catch (error) {
    console.error("Error deleting student:", error);
    alert("Failed to delete student");
  }
}

setupSearch();
setupFormToggle();
setupStudentForm();
loadStudents();



function exportToExcel() {
  if (!allStudents || allStudents.length === 0) {
    alert("No student data to export");
    return;
  }

  const excelData = allStudents.map((student) => ({
    Name: student.name || "",
    Roll_No: student.roll_no || "",
    DOB: student.dob || "",
    Mobile_No: student.mobile_no || "",
    Quota: student.quota || "",
    Community: student.community_no || "",
    Address: student.address || "",
    EMIS: student.emis || "",
    Income: student.income || "",
    Aadhaar: student.aadhaar || "",
    UMIS: student.umis || "",
    FG: student.fg || "",
    Seven_Point_Five: student.seven_point_five || "",
    Community_Scholarship: student.community_scholarship || "",
    CGPA: student.cgpa || "",
    SGPA: student.sgpa || "",
    Overall_Attendance: student.overall_attendance || ""
  }));

  const worksheet = XLSX.utils.json_to_sheet(excelData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  XLSX.writeFile(workbook, "Student_Details.xlsx");
}

async function exportToPDF() {
  if (!allStudents || allStudents.length === 0) {
    alert("No student data to export");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const tableColumn = [
    "Name",
    "Roll No",
    "DOB",
    "Mobile",
    "Quota",
    "Community"
  ];

  const tableRows = allStudents.map((student) => [
    student.name || "",
    student.roll_no || "",
    student.dob || "",
    student.mobile_no || "",
    student.quota || "",
    student.community_no || ""
  ]);

  doc.setFontSize(16);
  doc.text("Student Details Report", 14, 15);

  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    startY: 25,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [30, 64, 175] }
  });

  doc.save("Student_Details.pdf");
}

function printStudents() {
  const table = document.querySelector(".table-wrap").innerHTML;

  const printWindow = window.open("", "", "width=1000,height=700");
  printWindow.document.write(`
    <html>
      <head>
        <title>Print Student Details</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
          }
          h2 {
            text-align: center;
            margin-bottom: 20px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          th, td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
            font-size: 12px;
          }
          th {
            background: #ddd;
          }
        </style>
      </head>
      <body>
        <h2>Student Details</h2>
        ${table}
      </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.print();
}