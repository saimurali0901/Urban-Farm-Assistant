// Reference DOM elements
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const captureButton = document.getElementById('capture');

// Check for camera access using getUserMedia
if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      // Set the video source to the stream from the camera
      video.srcObject = stream;
      video.play();
    })
    .catch(error => {
      console.error("Error accessing the camera:", error);
      alert("Could not access the camera. Please ensure you have a camera and have given permission.");
    });
} else {
  alert("Sorry, your browser does not support camera access.");
}

// Capture image when button is clicked
captureButton.addEventListener('click', () => {
  // Set canvas dimensions to the video dimensions
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  // Draw the current video frame into the canvas
  const context = canvas.getContext('2d');
  context.drawImage(video, 0, 0, canvas.width, canvas.height);
});
// After capturing the image and converting it to base64:
const imageData = canvas.toDataURL("image/png");

const plantName = prompt("Enter plant name:");
const task = prompt("Enter a task for this plant:");

// Create plant object
const newPlant = {
  name: plantName || "Unnamed Plant",
  task: task || "No task set",
  image: imageData
};

// Get existing data
let gardenData = JSON.parse(localStorage.getItem("capturedPlants")) || [];

// Add new plant
gardenData.push(newPlant);

// Save updated data
localStorage.setItem("capturedPlants", JSON.stringify(gardenData));

alert("✅ Plant saved to My Garden!");
