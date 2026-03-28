import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./BookingPage.css"; // Make sure to use the CSS below

function BookingPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { hotel, roomType } = state;

  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: ""
  });

  const [payment, setPayment] = useState({
    card: "",
    cvv: ""
  });

  // STEP 1: Validate & go to payment
  const handleNext = () => {
    if (!form.name || !form.email || !form.phone || !form.date) {
      alert("Fill all details");
      return;
    }

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    const exists = bookings.find(
      (b) =>
        b.hotel.name === hotel.name &&
        b.roomType === roomType &&
        b.date === form.date
    );

    if (exists) {
      alert("Room already booked on this date ❌");
      return;
    }

    setStep(2);
  };

  // STEP 2: Payment + Save booking
  const handlePayment = () => {
    if (!payment.card || !payment.cvv) {
      alert("Enter payment details");
      return;
    }

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push({
      ...form,
      hotel,
      roomType
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Payment Successful & Booking Confirmed ✅");
    navigate("/history");
  };

  return (
    <div className="booking-page">
      <div className="booking-card">
        <h2>{hotel.name}</h2>
        <p>Room: {roomType}</p>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <button onClick={handleNext}>Proceed to Payment</button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h3>Payment</h3>
            <input
              placeholder="Card Number"
              value={payment.card}
              onChange={(e) => setPayment({ ...payment, card: e.target.value })}
            />
            <input
              placeholder="CVV"
              value={payment.cvv}
              onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
            />
            <button onClick={handlePayment}>Pay & Confirm</button>
          </>
        )}
      </div>
    </div>
  );
}

export default BookingPage;