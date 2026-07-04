let announcements = [];

const formBox = document.getElementById("announcementFormBox");
const toggleBtn = document.getElementById("toggleFormBtn");
const form = document.getElementById("announcementForm");
const list = document.getElementById("announcementList");

// Toggle form
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    formBox.style.display =
      formBox.style.display === "none" ? "block" : "none";
  });
}

// Submit form
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newAnnouncement = {
      title: document.getElementById("title").value,
      message: document.getElementById("message").value,
      date: new Date().toLocaleString()
    };

    announcements.unshift(newAnnouncement);

    form.reset();
    formBox.style.display = "none";

    renderAnnouncements();
  });
}

// Render announcements
function renderAnnouncements() {
  list.innerHTML = "";

  if (announcements.length === 0) {
    list.innerHTML = `
      <div class="glass-card announcement-card">
        <h3>No announcements</h3>
        <p>Add your first update</p>
      </div>
    `;
    return;
  }

  announcements.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "glass-card announcement-card";

    card.innerHTML = `
      <div class="announcement-top">
        <h3>${item.title}</h3>
        <button class="delete-btn" data-index="${index}">Delete</button>
      </div>
      <p class="announcement-msg">${item.message}</p>
      <span class="announcement-date">${item.date}</span>
    `;

    list.appendChild(card);
  });

  // Attach delete events
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const index = this.getAttribute("data-index");

      if (!confirm("Delete this announcement?")) return;

      announcements.splice(index, 1);
      renderAnnouncements();
    });
  });
}

// Initial render
renderAnnouncements();