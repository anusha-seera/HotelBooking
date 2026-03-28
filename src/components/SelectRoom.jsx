import { useLocation, useNavigate } from "react-router-dom";

import "./SelectRoom.css";
function SelectRoom() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const hotel = state?.hotel;

  if (!hotel) {
    return <h2>No Hotel Selected</h2>;
  }

  return (
    <div className="room-page">

      <h1>{hotel.name}</h1>
      <h2>Select Room</h2>

      <div className="room-container">

        {/* BASIC ROOM */}
        <div className="room-card">
          <img
            src="https://images.unsplash.com/photo-1566665797739-1674de7a421a"
            alt="Basic Room"
          />
          <h3>Basic Room</h3>

          <ul>
            <li>Bed</li>
            <li>Fan</li>
            <li>TV</li>
          </ul>

          <button onClick={() =>
            navigate("/booking", {
              state: { hotel, roomType: "Basic" }
            })
          }>
            Select Basic
          </button>
        </div>

        {/* DELUXE ROOM */}
        <div className="room-card">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
            alt="Deluxe Room"
          />
          <h3>Deluxe Room</h3>

          <ul>
            <li>AC</li>
            <li>WiFi</li>
            <li>TV</li>
            <li>Mini Bar</li>
          </ul>

          <button onClick={() =>
            navigate("/booking", {
              state: { hotel, roomType: "Deluxe" }
            })
          }>
            Select Deluxe
          </button>
        </div>

      </div>

      {/* BACK BUTTON */}
      <button onClick={() => navigate(-1)}>
        Back
      </button>

    </div>
  );
}

export default SelectRoom;