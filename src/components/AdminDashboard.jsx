import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [hotel, setHotel] = useState({
    name: "",
    city: "",
    price: "",
    rating: "",
    food: "",
    places: ""
  });

  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("hotels")) || [];
    setHotels(data);
  }, []);

  const logout = () => {
    localStorage.removeItem("admin");
    navigate("/");
  };

  const addHotel = () => {
    if (!hotel.name || !hotel.city) {
      alert("Fill required fields");
      return;
    }

    // ✅ FIXED HOTEL IMAGES (NEVER FAIL)
    const baseImages = [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32"
    ];

    // 🔥 UNIQUE VERSION EVERY TIME (NO SAME LOOK)
    const index = Math.floor(Math.random() * baseImages.length);
    const unique = Date.now(); // cache breaker

    const imageUrl = `${baseImages[index]}?auto=format&fit=crop&w=400&q=80&v=${unique}`;

    const newHotel = {
      ...hotel,
      image: imageUrl
    };

    const updated = [...hotels, newHotel];
    setHotels(updated);
    localStorage.setItem("hotels", JSON.stringify(updated));

    setHotel({
      name: "",
      city: "",
      price: "",
      rating: "",
      food: "",
      places: ""
    });
  };

  const deleteHotel = (index) => {
    const updated = hotels.filter((_, i) => i !== index);
    setHotels(updated);
    localStorage.setItem("hotels", JSON.stringify(updated));
  };

  return (
    <div className="admin-dash">

      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="admin-form">
        <input
          placeholder="Hotel Name"
          value={hotel.name}
          onChange={(e)=>setHotel({...hotel,name:e.target.value})}
        />

        <input
          placeholder="City"
          value={hotel.city}
          onChange={(e)=>setHotel({...hotel,city:e.target.value})}
        />

        <input
          placeholder="Price"
          value={hotel.price}
          onChange={(e)=>setHotel({...hotel,price:e.target.value})}
        />

        <input
          placeholder="Rating"
          value={hotel.rating}
          onChange={(e)=>setHotel({...hotel,rating:e.target.value})}
        />

        <input
          placeholder="Food Rating"
          value={hotel.food}
          onChange={(e)=>setHotel({...hotel,food:e.target.value})}
        />

        <input
          placeholder="Nearby Places"
          value={hotel.places}
          onChange={(e)=>setHotel({...hotel,places:e.target.value})}
        />

        <button onClick={addHotel}>Add Hotel</button>
      </div>

      <div className="hotel-list">
        {hotels.map((h, i) => (
          <div key={i} className="hotel-card">
            <img src={h.image} alt="hotel" />
            <h3>{h.name}</h3>
            <p>{h.city}</p>
            <p>₹{h.price}</p>
            <p>⭐ {h.rating}</p>

            <button onClick={()=>deleteHotel(i)}>Delete</button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default AdminDashboard;