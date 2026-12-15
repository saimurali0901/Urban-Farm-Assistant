
fetch('plants.json')
.then(response => response.json())
.then(data => {
  const container = document.getElementById('plant-list');
  data.forEach(plant => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h2>${plant.name}</h2>
      <p><strong>Sunlight:</strong> ${plant.sunlight}</p>
      <p><strong>Water:</strong> ${plant.water}</p>
      <p><strong>Soil:</strong> ${plant.soil}</p>
      <p><strong>img:</stong> ${plant.img}</p>
    `;
    container.appendChild(card);
  });
});
function searchPlants() {
const query = document.getElementById('searchInput').value.toLowerCase();
const filtered = plantsData.filter(plant =>
plant.name.toLowerCase().includes(query)
);
displayPlants(filtered);
}

  