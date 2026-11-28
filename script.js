// PARKmate beginner demo: save and retrieve a selected parking bay.

const mallSelect = document.getElementById('mall');
const floorSelect = document.getElementById('floor');
const zoneSelect = document.getElementById('zone');
const baySelect = document.getElementById('bay');
const saveButton = document.getElementById('saveButton');
const showButton = document.getElementById('showButton');
const clearButton = document.getElementById('clearButton');
const savedLocation = document.getElementById('savedLocation');
const message = document.getElementById('message');

// Save the selected mall, floor, zone and bay in the browser.
saveButton.addEventListener('click', function () {
  const location = {
    mall: mallSelect.value,
    floor: floorSelect.value,
    zone: zoneSelect.value,
    bay: baySelect.value
  };

  localStorage.setItem('parkMateLocation', JSON.stringify(location));
  message.textContent = 'Parking location saved!';
  savedLocation.textContent = formatLocation(location);
});


// Read the saved location from the browser and display it.
showButton.addEventListener('click', function () {
  const savedData = localStorage.getItem('parkMateLocation');

  if (savedData === null) {
    savedLocation.textContent = 'No location saved yet.';
    message.textContent = 'Please save a location first.';
    return;
  }


  const location = JSON.parse(savedData);
  savedLocation.textContent = formatLocation(location);
  message.textContent = 'Here is your saved parking location.';
});


// Remove the saved location from the browser.
clearButton.addEventListener('click', function () {
  localStorage.removeItem('parkMateLocation');
  savedLocation.textContent = 'No location saved yet.';
  message.textContent = 'Saved location cleared.';
});


// Build a readable location string from the saved details.
function formatLocation(location) {
  return `${location.mall} — Floor ${location.floor}, Zone ${location.zone}, Bay ${location.bay}`;
}
