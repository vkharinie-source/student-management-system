async function loadDashboardData() {
  try {
    const res = await fetch("http://localhost:5000/students");
    const students = await res.json();

    // counts
    const total = students.length;
    const gq = students.filter(s => s.quota === "GQ").length;
    const mq = students.filter(s => s.quota === "MQ").length;
    const communities = new Set(students.map(s => s.community_no)).size;

    // update UI
    document.getElementById("dashTotalStudents").textContent = total;
    document.getElementById("dashGqStudents").textContent = gq;
    document.getElementById("dashMqStudents").textContent = mq;
    document.getElementById("dashCommunityCount").textContent = communities;

    // recent students
    const box = document.getElementById("dashboardRecentStudents");
    box.innerHTML = "";

    students.slice(-5).reverse().forEach((s, i) => {
      box.innerHTML += `
        <div class="activity-item">
          <div class="activity-badge">${i + 1}</div>
          <div>
            <h4>${s.name}</h4>
            <p>${s.roll_no} • ${s.quota}</p>
          </div>
        </div>
      `;
    });

  } catch (err) {
    console.log("Error:", err);
  }
}

loadDashboardData();