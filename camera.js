
  const video = document.getElementById("camera");
  const canvas = document.createElement("canvas");
  const preview = document.getElementById("preview");
  const captureBtn = document.getElementById("capture-btn");

  // Start camera
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      video.srcObject = stream;
    });

  captureBtn.addEventListener("click", () => {
    // Take snapshot
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/png");
    preview.src = imageData;

    // Add plant data
    const plantName = prompt("Enter plant name:");
    const task = prompt("Enter a task for this plant:");

    const newPlant = {
      name: plantName || "Unnamed Plant",
      task: task || "No task",
      image: imageData,
      timestamp: new Date().toISOString()
    };

    // Save to localStorage
    const existingPlants = JSON.parse(localStorage.getItem("capturedPlants")) || [];
    existingPlants.push(newPlant);
    localStorage.setItem("capturedPlants", JSON.stringify(existingPlants));

    alert("🌱 Plant added to My Garden!");
  });
  let gardenImages = JSON.parse(localStorage.getItem('myGardenImages')) || [];
  gardenImages.push(imageData); // imageData is base64 string from canvas
  localStorage.setItem('myGardenImages', JSON.stringify(gardenImages));
  
