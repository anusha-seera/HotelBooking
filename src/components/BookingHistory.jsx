import { useState, useEffect } from "react";
import "./BookingHistory.css"

function BookingHistory() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);

  const cancelBooking = (index) => {
    const updated = bookings.filter((_, i) => i !== index);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  return (
    <div style={{padding:"20px"}}>

      <h2>My Bookings</h2>

      {bookings.length === 0 && <p>No bookings yet</p>}

      {bookings.map((b, i) => (
        <div key={i} style={{
          border:"1px solid gray",
          padding:"10px",
          margin:"10px"
        }}>
          <h3>{b.hotel.name}</h3>
          <p>{b.hotel.city}</p>
          <p>Room: {b.roomType}</p>
          <p>Date: {b.date}</p>

          <button onClick={()=>cancelBooking(i)}>
            Cancel Booking
          </button>
        </div>
      ))}

    </div>
  );
}

export default BookingHistory;