import { useNavigate } from "react-router-dom";
import "./Home.css";
import bgVideo from "../assets/bg.mp4";   // 🔥 put your video name here

function Home() {
  const navigate = useNavigate();

  const goToAuth = (role) => {
    navigate(`/auth/${role}`);
  };

  const goDashboard = () => {
    const user = localStorage.getItem("user");
    const admin = localStorage.getItem("admin");

    if (user) navigate("/user");
    else if (admin) navigate("/admin");
    else alert("Please login first");
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="home">

      {/* 🔝 NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">HotelBook</h2>

        <div className="nav-links">
          <button onClick={() => window.scrollTo(0, 0)}>Home</button>
          <button onClick={goDashboard}>Dashboard</button>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      {/* 🎥 HERO SECTION */}
      <section className="hero">
        <video autoPlay loop muted className="bg-video">
          <source src={bgVideo} type="video/mp4" />
        </video>

        <div className="overlay">
          <h1>Find Your Perfect Stay</h1>
          <p>Book best hotels at best prices</p>

          <div className="role-buttons">
            <button onClick={() => goToAuth("user")}>User</button>
            <button onClick={() => goToAuth("admin")}>Admin</button>
          </div>
        </div>
      </section>

      {/* ⭐ FEATURES SECTION */}
      <section className="features">
        <h2>Our Features</h2>

        <div className="features-grid">
          <div className="card">
            <h3>Best Hotels</h3>
            <p>Top rated hotels from every city</p>
          </div>

          <div className="card">
            <h3>Low Prices</h3>
            <p>Affordable rooms for everyone</p>
          </div>

          <div className="card">
            <h3>Easy Booking</h3>
            <p>Book your room in just few clicks</p>
          </div>

          <div className="card">
            <h3>Safe & Secure</h3>
            <p>Your data is always protected</p>
          </div>
        </div>
      </section>

      {/* 📢 CTA SECTION */}
      <section className="cta">
        <h2>Start Your Journey Today ✈️</h2>
        <p>Choose your destination and enjoy your stay</p>
      </section>

    </div>
  );
}

export default Home;