/* JavaScript */
function initMap() {
  var map = L.map('map').setView([51.505, -0.09], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
  }).addTo(map);

  fetch('/api/beaches')
    .then(response => response.json())
    .then(beaches => {
      beaches.forEach(beach => {
        L.marker([beach.location.coordinates[1], beach.location.coordinates[0]])
          .addTo(map)
          .bindPopup(`<b>${beach.name}</b><br>${beach.description}`);
      });
    })
    .catch(error => {
      console.error('Error retrieving beaches:', error);
      alert('Failed to load beach data. Please try again later.');
    });
}

function handleBooking() {
  const bookingData = {
    user_id: document.getElementById('user_id').value,
    sunbed_id: document.getElementById('sunbed_id').value,
    booking_date: document.getElementById('booking_date').value,
    status: 'Pending'
  };

  fetch('/api/bookings', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bookingData),
  })
    .then(response => response.json())
    .then(data => {
      alert('Booking successful! Your booking ID is ' + data.id);
    })
    .catch(error => {
      console.error('Error creating booking:', error);
      alert('Failed to create booking. Please try again later.');
    });
}

document.addEventListener('DOMContentLoaded', (event) => {
  initMap();
  document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();
    handleBooking();
  });
});