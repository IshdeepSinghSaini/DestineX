const socket = io();
const tripDetail = document.querySelector('[data-trip-id]');
const eventDetail = document.querySelector('[data-event-id]');
const notice = document.getElementById('live-notice');

if (tripDetail) {
  socket.emit('joinTrip', tripDetail.dataset.tripId);
}

if (eventDetail) {
  socket.emit('joinEvent', eventDetail.dataset.eventId);
}

socket.on('seatUpdate', ({ tripId, availableSeats }) => {
  document.querySelectorAll(`[data-seat-count="${tripId}"]`).forEach((element) => {
    element.textContent = availableSeats;
  });
});

socket.on('eventSeatUpdate', ({ eventId, bookedSeats, availableSeats }) => {
  document.querySelectorAll(`[data-event-seat-count="${eventId}"]`).forEach((element) => {
    element.textContent = availableSeats;
  });

  bookedSeats.forEach((seatId) => {
    const checkbox = document.getElementById(`seat-${seatId}`);
    if (!checkbox) return;

    checkbox.checked = false;
    checkbox.disabled = true;
    checkbox.nextElementSibling.classList.add('booked');
  });
});

socket.on('bookingNotification', ({ message }) => {
  if (!notice) return;

  notice.textContent = message;
  notice.classList.remove('hidden');

  setTimeout(() => {
    notice.classList.add('hidden');
  }, 5000);
});
