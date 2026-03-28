import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./UserDashboard.css";

function UserDashboard() {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("hotels")) || [];
    setHotels(data);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const filteredHotels = hotels.filter(h =>
    h.city.toLowerCase().includes(city.toLowerCase())
  );

  return (
    <div className="user-dash">

      <div className="user-header">
        <marquee className="welcome-text">
  Welcome to Book Your Best Hotel ✨
    </marquee>

        <button onClick={()=>navigate("/history")}>
          My Bookings
        </button>

        <button onClick={logout}>
          Logout
        </button>
      </div>

      <input
        placeholder="Search city..."
        value={city}
        onChange={(e)=>setCity(e.target.value)}
      />

      <div className="hotel-list">
        {filteredHotels.map((h, i) => (
          <div key={i} className="hotel-card">
            <img src={h.image} alt="hotel" />
            <h3>{h.name}</h3>
            <p>{h.city}</p>
            <p>₹{h.price}</p>

            {/* UPDATED BUTTON */}
            <button onClick={() =>
              navigate("/select-room", { state: { hotel: h } })
            }>
              Book
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}

export default UserDashboard;