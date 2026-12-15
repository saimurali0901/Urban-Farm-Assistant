window.onload = () => {
    const settings = JSON.parse(localStorage.getItem("userSettings")) || {};
    const theme = settings.theme || "light";
    document.body.classList.add(theme + "-theme");
  };
  window.onload = () => {
    const settings = JSON.parse(localStorage.getItem("userSettings")) || {};
    const theme = settings.theme || "Dark";
    document.body.classList.add(theme + "-theme");
  };