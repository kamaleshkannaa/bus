import { useState } from "react";

function CancelTicket({ onCancelByKey }) {
  const [bookingKey, setBookingKey] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedKey = bookingKey.trim();
    if (!trimmedKey) return;

    const cancelled = onCancelByKey(trimmedKey);
    if (cancelled) {
      setBookingKey("");
    }
  }

  return (
    <div className="card">
      <h2>Cancel Ticket</h2>
      <p className="helper-text">
        Enter your unique booking key to cancel your ticket and free the seats.
      </p>

      <form onSubmit={handleSubmit} className="cancel-form">
        <input
          type="text"
          placeholder="Enter Booking Key (e.g. BUS-...)"
          value={bookingKey}
          onChange={(e) => setBookingKey(e.target.value)}
          aria-label="Unique Booking Key"
        />
        <button
          type="submit"
          className="btn btn-danger"
          disabled={!bookingKey.trim()}
        >
          Cancel Ticket
        </button>
      </form>
    </div>
  );
}

export default CancelTicket;
