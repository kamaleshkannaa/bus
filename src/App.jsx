import { useEffect, useState } from "react";
import "./App.css";
import SeatGrid from "./components/SeatGrid";
import BookingSummary from "./components/BookingSummary";
import CancelTicket from "./components/CancelTicket";
import BookingList from "./components/BookingList";

const STORAGE_KEY = "bus_bookings_data";
const MAX_SEATS_PER_BOOKING = 6;
const ROWS = ["A", "B", "C", "D", "E"];
const SEATS_PER_ROW = 8;

function generateSeats() {
  const seatList = [];

  for (let i = 0; i < ROWS.length; i++) {
    const row = ROWS[i];
    const price = row === "D" || row === "E" ? 250 : 150;

    for (let num = 1; num <= SEATS_PER_ROW; num++) {
      seatList.push({
        id: `${row}${num}`,
        row,
        number: num,
        price,
      });
    }
  }

  return seatList;
}

function createUniqueBookingKey(existingBookings) {
  let key = "";
  let isDuplicate = true;

  while (isDuplicate) {
    const timePart = Date.now().toString(36).toUpperCase().slice(-4);
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
    key = `BUS-${timePart}-${randomPart}`;
    isDuplicate = existingBookings.some((b) => b.bookingKey === key);
  }

  return key;
}

function loadSavedBookings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [seats] = useState(() => generateSeats());
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookings, setBookings] = useState(() => loadSavedBookings());
  const [passengerName, setPassengerName] = useState("");
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  }, [bookings]);

  const bookedSeats = bookings.flatMap((booking) => booking.seats);

  const selectedSeatDetails = seats.filter((seat) =>
    selectedSeats.includes(seat.id)
  );
  const totalAmount = selectedSeatDetails.reduce(
    (sum, seat) => sum + seat.price,
    0
  );

  function handleSeatClick(seatId) {
    setStatusMessage(null);

    if (bookedSeats.includes(seatId)) {
      setStatusMessage({
        type: "error",
        text: `Seat ${seatId} is already booked and cannot be selected.`,
      });
      return;
    }

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats((prev) => prev.filter((id) => id !== seatId));
      return;
    }

    if (selectedSeats.length >= MAX_SEATS_PER_BOOKING) {
      setStatusMessage({
        type: "error",
        text: `You can book a maximum of ${MAX_SEATS_PER_BOOKING} seats per booking.`,
      });
      return;
    }

    setSelectedSeats((prev) => [...prev, seatId]);
  }

  function handleConfirmBooking(e) {
    e.preventDefault();

    if (selectedSeats.length === 0) {
      setStatusMessage({
        type: "error",
        text: "Please select at least one seat before confirming.",
      });
      return;
    }

    const uniqueKey = createUniqueBookingKey(bookings);
    const newBooking = {
      bookingKey: uniqueKey,
      passengerName: passengerName.trim() || "Passenger",
      seats: [...selectedSeats],
      totalAmount,
      bookedAt: new Date().toLocaleString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setSelectedSeats([]);
    setPassengerName("");
    setStatusMessage({
      type: "success",
      text: `Booking confirmed! Your unique booking key is ${uniqueKey}. Save it if you need to cancel later.`,
    });
  }

  function handleCancelByKey(inputKey) {
    const cleanKey = inputKey.trim().toLowerCase();
    const foundBooking = bookings.find(
      (booking) => booking.bookingKey.toLowerCase() === cleanKey
    );

    if (!foundBooking) {
      setStatusMessage({
        type: "error",
        text: `No booking found with key "${inputKey.trim()}".`,
      });
      return false;
    }

    setBookings((prev) =>
      prev.filter((booking) => booking.bookingKey !== foundBooking.bookingKey)
    );
    setStatusMessage({
      type: "success",
      text: `Booking ${foundBooking.bookingKey} cancelled! Seats (${foundBooking.seats.join(
        ", "
      )}) are now available.`,
    });
    return true;
  }

  function handleClearSelection() {
    setSelectedSeats([]);
    setStatusMessage(null);
  }

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>Bus Ticket Booking</h1>
        <p>Rows A–C: ₹150 per seat | Rows D–E: ₹250 per seat | Max 6 seats per booking</p>
      </header>

      {statusMessage && (
        <div
          className={`alert ${
            statusMessage.type === "error" ? "alert-error" : "alert-success"
          }`}
          role="status"
        >
          <span>{statusMessage.text}</span>
          <button
            type="button"
            className="alert-close"
            onClick={() => setStatusMessage(null)}
            aria-label="Close message"
          >
            ×
          </button>
        </div>
      )}

      <main className="main-layout">
        <div className="left-column">
          <SeatGrid
            seats={seats}
            selectedSeats={selectedSeats}
            bookedSeats={bookedSeats}
            onSeatClick={handleSeatClick}
          />
        </div>

        <div className="right-column">
          <BookingSummary
            selectedSeatDetails={selectedSeatDetails}
            totalAmount={totalAmount}
            maxSeats={MAX_SEATS_PER_BOOKING}
            passengerName={passengerName}
            onPassengerNameChange={setPassengerName}
            onConfirmBooking={handleConfirmBooking}
            onClearSelection={handleClearSelection}
          />

          <CancelTicket onCancelByKey={handleCancelByKey} />

          <BookingList bookings={bookings} onCancelByKey={handleCancelByKey} />
        </div>
      </main>
    </div>
  );
}

export default App;
