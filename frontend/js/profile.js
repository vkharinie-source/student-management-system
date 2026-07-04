async function loadProfile() {
  try {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
      alert("No student selected");
      return;
    }

    const response = await fetch("http://localhost:5000/students");
    const students = await response.json();

    const student = students.find((s) => s._id === id);

    if (!student) {
      alert("Student not found");
      return;
    }

    document.getElementById("profileName").textContent = student.name || "-";
    document.getElementById("profileRoll").textContent = student.roll_no || "-";
    document.getElementById("profileQuota").textContent = student.quota || "-";
    document.getElementById("profileCommunity").textContent = student.community_no || "-";
    document.getElementById("profileDob").textContent = student.dob || "-";
    document.getElementById("profileMobile").textContent = student.mobile_no || "-";
    document.getElementById("profileAddress").textContent = student.address || "-";
    document.getElementById("profileEmis").textContent = student.emis || "-";
    document.getElementById("profileIncome").textContent = student.income || "-";
    document.getElementById("profileAadhaar").textContent = student.aadhaar || "-";
    document.getElementById("profileUmis").textContent = student.umis || "-";
    document.getElementById("profileFg").textContent = student.fg || "-";
    document.getElementById("profileSeven").textContent = student.seven_point_five || "-";
    document.getElementById("profileScholarship").textContent = student.community_scholarship || "-";

    document.getElementById("summaryName").textContent = student.name || "-";
    document.getElementById("summaryRoll").textContent = student.roll_no || "-";
    document.getElementById("summaryQuota").textContent = student.quota || "-";
    document.getElementById("summaryCommunity").textContent = student.community_no || "-";

    const firstLetter = (student.name || "S").trim().charAt(0).toUpperCase();
    document.querySelector(".profile-avatar").textContent = firstLetter;
  } catch (error) {
    console.error("Error loading profile:", error);
  }
}

loadProfile();