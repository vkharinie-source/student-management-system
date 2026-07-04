let allStudents = [];

async function loadStudents() {
  const tableBody = document.getElementById("studentTableBody");
  if (!tableBody) return;

  try {
    const response = await fetch("http://localhost:5000/students");
    const students = await response.json();

    allStudents = students;
    displayStudents(allStudents);
  } catch (error) {
    tableBody.innerHTML = `<tr><td colspan="7">Failed to load students</td></tr>`;
    console.error("Error fetching students:", error);
  }
}

function displayStudents(students) {
  const tableBody = document.getElementById("studentTableBody");
  tableBody.innerHTML = "";

  if (students.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="7">No students found</td></tr>`;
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
      <td>
        <button class="delete-btn" onclick="deleteStudent('${student._id}')">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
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
    formContainer.style.display =
      formContainer.style.display === "none" ? "block" : "none";
  });
}

function setupStudentForm() {
  const studentForm = document.getElementById("studentForm");
  if (!studentForm) return;

  studentForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const studentData = {
      name: document.getElementById("name").value,
      roll_no: document.getElementById("roll_no").value,
      dob: document.getElementById("dob").value,
      mobile_no: document.getElementById("mobile_no").value,
      quota: document.getElementById("quota").value,
      community_no: document.getElementById("community_no").value
    };

    try {
      const response = await fetch("http://localhost:5000/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(studentData)
      });

      const data = await response.json();
      alert(data.message || "Student added successfully");

      studentForm.reset();
      document.getElementById("formContainer").style.display = "none";
      loadStudents();
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Failed to add student");
    }
  });
}

async function deleteStudent(id) {
  const confirmDelete = confirm("Are you sure you want to delete this student?");
  if (!confirmDelete) return;

  try {
    const response = await fetch(`http://localhost:5000/students/${id}`, {
      method: "DELETE"
    });

    const data = await response.json();
    alert(data.message);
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




