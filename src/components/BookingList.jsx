function BookingList({ bookings, onCancelByKey }) {
  return (
    <div className="card">
      <div className="section-header">
        <h2>Confirmed Bookings</h2>
        <span className="seat-count-badge">{bookings.length}</span>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-box">No confirmed bookings yet.</div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div key={booking.bookingKey} className="booking-item">
              <div className="booking-item-top">
                <span className="booking-key-badge">{booking.bookingKey}</span>
                <span className="booking-amount">₹{booking.totalAmount}</span>
              </div>

              <p className="booking-meta">
                <strong>Passenger:</strong> {booking.passengerName}
              </p>
              <p className="booking-meta">
                <strong>Seats:</strong> {booking.seats.join(", ")}
              </p>
              <p className="booking-date">{booking.bookedAt}</p>

              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={() => onCancelByKey(booking.bookingKey)}
              >
                Cancel This Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookingList;
