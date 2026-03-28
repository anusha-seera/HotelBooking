import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Auth from "./components/Auth";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import BookingPage from "./components/BookingPage";
import BookingHistory from "./components/BookingHistory";
import SelectRoom from "./components/SelectRoom";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/auth/:role" element={<Auth />} />

        <Route path="/user" element={<UserDashboard />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/select-room" element={<SelectRoom/>} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/history" element={<BookingHistory />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;