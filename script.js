let storedFiles = [];

const fileInput = document.getElementById("fileUpload");
const preview = document.getElementById("preview");
const fileList = document.getElementById("file-list");
const viewList = document.getElementById("viewList");
const gallery = document.getElementById("gallery");
const dropZone = document.getElementById("dropZone");
const uploadSection = document.getElementById("uploadSection");
const loginForm = document.getElementById("loginForm");
const loadingSpinner = document.getElementById("loadingSpinner");
const aboutSection = document.getElementById("aboutSection");
const alertBox = document.getElementById("alertBox");
const fileCount = document.getElementById("fileCount");

fileInput.addEventListener("change", () => handleFiles([...fileInput.files]));

function handleFiles(files) {
  preview.innerHTML = "";
  fileList.innerHTML = "";

  storedFiles.push(...files);
  fileCount.textContent = storedFiles.length;
  updateViewSection();

  files.forEach(file => {
    if (file.type.startsWith("image/")) {
      let img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      gallery.appendChild(img);
    }
    const item = document.createElement("p");
    item.textContent = `📄 ${file.name} (${Math.round(file.size/1024)} KB)`;
    fileList.appendChild(item);
  });
}

function updateViewSection() {
  viewList.innerHTML = "";
  if (storedFiles.length === 0) {
    viewList.textContent = "(No uploaded items yet)";
    return;
  }
  storedFiles.forEach(file => {
    const p = document.createElement("p");
    p.textContent = `📄 ${file.name}`;
    viewList.appendChild(p);
  });
}

function checkLogin() {
  let user = document.getElementById("usernameInput").value;
  let pass = document.getElementById("passwordInput").value;

  loadingSpinner.classList.remove("hidden");

  setTimeout(() => {
    loadingSpinner.classList.add("hidden");
    if (user === "admin" && pass === "oooo") {
      uploadSection.classList.remove("hidden");
      loginForm.classList.add("hidden");
      showAlert("Login successful!", "success");
    } else {
      showAlert("Invalid username or password!", "error");
    }
  }, 1200);
}

function logout() {
  uploadSection.classList.add("hidden");
  loginForm.classList.remove("hidden");
  showAlert("Logged out successfully.", "info");
}

function toggleAbout() {
  aboutSection.classList.toggle("hidden");
}

function showAlert(message, type) {
  alertBox.textContent = message;
  // reset classes then add type + show
  alertBox.className = "";
  alertBox.classList.add(type);
  alertBox.classList.remove("hidden");

  // auto-hide after 3 seconds
  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 3000);
}