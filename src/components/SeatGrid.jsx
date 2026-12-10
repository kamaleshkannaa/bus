function SeatGrid({ seats, selectedSeats, bookedSeats, onSeatClick }) {
  const rows = ["A", "B", "C", "D", "E"];

  function renderSeatButton(seat) {
    const isBooked = bookedSeats.includes(seat.id);
    const isSelected = selectedSeats.includes(seat.id);

    let seatClass = "seat-btn available";
    if (isBooked) seatClass = "seat-btn booked";
    else if (isSelected) seatClass = "seat-btn selected";

    const statusText = isBooked
      ? "Booked"
      : isSelected
      ? "Selected"
      : "Available";

    return (
      <button
        key={seat.id}
        type="button"
        className={seatClass}
        disabled={isBooked}
        onClick={() => onSeatClick(seat.id)}
        aria-label={`Seat ${seat.id}, ₹${seat.price}, ${statusText}`}
        title={`Seat ${seat.id} - ₹${seat.price} (${statusText})`}
      >
        {seat.id}
      </button>
    );
  }

  return (
    <div className="card seat-section">
      <div className="section-header">
        <h2>Select Your Seats</h2>
        <span className="seat-count-badge">
          {seats.length - bookedSeats.length} / {seats.length} Available
        </span>
      </div>

      <div className="legend">
        <div className="legend-item">
          <span className="legend-box available"></span>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <span className="legend-box selected"></span>
          <span>Selected</span>
        </div>
        <div className="legend-item">
          <span className="legend-box booked"></span>
          <span>Booked</span>
        </div>
      </div>

      <div className="bus-container">
        <div className="bus-front">
          <span>Front of Bus</span>
          <span className="driver-tag">Driver</span>
        </div>

        <div className="seat-rows">
          {rows.map((rowLetter) => {
            const rowSeats = seats.filter((seat) => seat.row === rowLetter);
            const rowPrice = rowSeats[0]?.price;
            const leftSide = rowSeats.slice(0, 4);
            const rightSide = rowSeats.slice(4, 8);

            return (
              <div key={rowLetter} className="seat-row-wrapper">
                {rowLetter === "A" && (
                  <div className="tier-divider">
                    <span>Standard Rows (A–C) — ₹150 / seat</span>
                  </div>
                )}
                {rowLetter === "D" && (
                  <div className="tier-divider">
                    <span>Premium Rows (D–E) — ₹250 / seat</span>
                  </div>
                )}

                <div className="seat-row">
                  <div className="row-label" title={`Row ${rowLetter} - ₹${rowPrice}`}>
                    <strong>{rowLetter}</strong>
                    <small>₹{rowPrice}</small>
                  </div>

                  <div className="seat-group">
                    {leftSide.map(renderSeatButton)}
                  </div>

                  <div className="aisle" aria-hidden="true"></div>

                  <div className="seat-group">
                    {rightSide.map(renderSeatButton)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default SeatGrid;
