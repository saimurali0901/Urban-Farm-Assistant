// Load saved settings
window.onload = () => {
    const settings = JSON.parse(localStorage.getItem("userSettings")) || {};
  
    if (settings.theme) document.getElementById("themeSelect").value = settings.theme;
    if (settings.notifications !== undefined)
      document.getElementById("notificationsToggle").checked = settings.notifications;
    if (settings.country) document.getElementById("countryInput").value = settings.country;
  };
  
  function saveSettings() {
    const theme = document.getElementById("themeSelect").value;
    const notifications = document.getElementById("notificationsToggle").checked;
    const country = document.getElementById("countryInput").value;
  
    const settings = {
      theme,
      notifications,
      country
    };
  
    localStorage.setItem("userSettings", JSON.stringify(settings));
    alert("✅ Settings saved!");
  }
  function saveSettings() {
    const theme = document.getElementById("themeSelect").value;
    const notifications = document.getElementById("notificationsToggle").checked;
    const country = document.getElementById("countryInput").value;
  
    const settings = {
      theme,
      notifications,
      country
    };
  
    localStorage.setItem("userSettings", JSON.stringify(settings));
    applyTheme(theme); // 👈 apply theme immediately
    alert("✅ Settings saved!");
  }
  
  // Load and apply theme
  window.onload = () => {
    const settings = JSON.parse(localStorage.getItem("userSettings")) || {};
    if (settings.theme) applyTheme(settings.theme);
    if (settings.notifications !== undefined)
      document.getElementById("notificationsToggle").checked = settings.notifications;
    if (settings.country) document.getElementById("countryInput").value = settings.country;
  };
  
  function applyTheme(theme) {
    document.body.classList.remove("light-theme", "dark-theme");
    if (theme === "dark") {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.add("light-theme");
    }
  }
  