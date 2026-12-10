function BookingSummary({
  selectedSeatDetails,
  totalAmount,
  maxSeats,
  passengerName,
  onPassengerNameChange,
  onConfirmBooking,
  onClearSelection,
}) {
  return (
    <div className="card">
      <h2>Booking Summary</h2>

      <p className="helper-text">
        Selected: <strong>{selectedSeatDetails.length}</strong> / {maxSeats} seats max
      </p>

      {selectedSeatDetails.length === 0 ? (
        <div className="empty-box">
          Click on any available seat to select it. Click again to deselect.
        </div>
      ) : (
        <div className="selected-list">
          {selectedSeatDetails.map((seat) => (
            <span key={seat.id} className="seat-chip">
              {seat.id} (₹{seat.price})
            </span>
          ))}
        </div>
      )}

      <div className="total-row">
        <span>Total Amount:</span>
        <span className="total-price">₹{totalAmount}</span>
      </div>

      <form onSubmit={onConfirmBooking} className="booking-form">
        <label htmlFor="passenger-name">Passenger Name</label>
        <input
          id="passenger-name"
          type="text"
          placeholder="Name"
          value={passengerName}
          onChange={(e) => onPassengerNameChange(e.target.value)}
        />

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={selectedSeatDetails.length === 0}
          >
            Confirm Booking
          </button>
          {selectedSeatDetails.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClearSelection}
            >
              Clear
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default BookingSummary;
