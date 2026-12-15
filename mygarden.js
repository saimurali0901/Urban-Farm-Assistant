const gardenContainer = document.getElementById("garden-container");
  const savedPlants = JSON.parse(localStorage.getItem("capturedPlants")) || [];

  if (savedPlants.length === 0) {
    gardenContainer.innerHTML = "<p>No plants saved yet!</p>";
  } else {
    savedPlants.forEach(plant => {
      const card = document.createElement("div");
      card.style.border = "1px solid green";
      card.style.padding = "10px";
      card.style.margin = "10px";
      card.style.textAlign = "center";

      card.innerHTML = `
        <img src="${plant.image}" alt="Plant" width="200"><br>
        <strong>${plant.name}</strong><br>
        <em>${plant.task}</em><br>
        <small>Added: ${new Date(plant.timestamp).toLocaleString()}</small>
      `;
      gardenContainer.appendChild(card);
    });
  }
  const gallery = document.getElementById('gallery');
const savedImages = JSON.parse(localStorage.getItem('myGardenImages')) || [];

savedImages.forEach((imgData, index) => {
  const imgWrapper = document.createElement('div');
  imgWrapper.className = 'plant-card';

  const img = document.createElement('img');
  img.src = imgData;
  img.alt = `Plant ${index + 1}`;
  img.style.width = '200px';

  imgWrapper.appendChild(img);
  gallery.appendChild(imgWrapper);
});
