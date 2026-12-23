
const windowElement = document.getElementById("app-window");
const windowTitle = document.getElementById("window-title");
const windowIcon = document.getElementById("window-icon");
const windowContent = document.getElementById("window-content");
const startMenu = document.getElementById("start-menu");

function openApp(app) {
  startMenu.classList.add("hidden");
  windowElement.classList.remove("hidden");

  if (app === "files") {
    windowIcon.textContent = "📁";
    windowTitle.textContent = "File Manager";

    windowContent.innerHTML = `
      <h2>File Manager</h2>
      <p>Welcome to your OpenDesk workspace.</p>

      <div class="app-card">
        <strong>📥 Downloads</strong>
        <p>Your downloaded files will be accessible here in a future version.</p>
      </div>

      <div class="app-card">
        <strong>📄 Documents</strong>
        <p>Your documents workspace.</p>
      </div>

      <div class="app-card">
        <strong>🖼️ Pictures</strong>
        <p>Your pictures workspace.</p>
      </div>

      <div class="app-card">
        <strong>🎵 Music</strong>
        <p>Your music workspace.</p>
      </div>
    `;
  }

  else if (app === "office") {
    windowIcon.textContent = "📄";
    windowTitle.textContent = "Office Centre";

    windowContent.innerHTML = `
      <h2>Office Centre</h2>
      <p>Your productivity workspace.</p>

      <div class="app-card">
        <strong>📝 Writer</strong>
        <p>For writing and editing documents.</p>
      </div>

      <div class="app-card">
        <strong>📊 Calc</strong>
        <p>For spreadsheets and calculations.</p>
      </div>

      <div class="app-card">
        <strong>📽️ Impress</strong>
        <p>For creating presentations.</p>
      </div>

      <p>Compatible offline office applications will be connected in a later version.</p>
    `;
  }

  else if (app === "settings") {
    windowIcon.textContent = "⚙️";
    windowTitle.textContent = "Settings";

    windowContent.innerHTML = `
      <h2>Settings</h2>
      <p>Manage your OpenDesk environment.</p>

      <div class="app-card">
        <strong>💻 System</strong>
        <p>OpenDesk OS version 1.1</p>
      </div>

      <div class="app-card">
        <strong>🌐 Network</strong>
        <p>Internet connection is managed by your device.</p>
      </div>

      <div class="app-card">
        <strong>🎨 Appearance</strong>
        <p>Dark desktop theme is active.</p>
      </div>

      <div class="app-card">
        <strong>ℹ️ About</strong>
        <p>OpenDesk is an independent Chromebook desktop project.</p>
      </div>
    `;
  }
}

function closeApp() {
  windowElement.classList.add("hidden");
}

function toggleStart() {
  startMenu.classList.toggle("hidden");
}

function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

  document.getElementById("date").textContent =
    now.toLocaleDateString([], {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
}

updateClock();
setInterval(updateClock, 1000);

document.addEventListener("click", function(event) {
  const startButton = document.querySelector(".start-button");

  if (
    !startMenu.contains(event.target) &&
    !startButton.contains(event.target)
  ) {
    startMenu.classList.add("hidden");
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeApp();
    startMenu.classList.add("hidden");
  }
});
