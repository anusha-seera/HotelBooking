import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Auth.css";

function Auth() {
  const { role } = useParams();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const handleSubmit = () => {
    if (!form.username || !form.password) {
      alert("Fill all fields");
      return;
    }

    // get existing account
    const existingUser = JSON.parse(localStorage.getItem(role));

    if (isLogin) {
      // 🔐 LOGIN LOGIC
      if (!existingUser) {
        alert("Account does not exist. Please signup first.");
        return;
      }

      if (
        existingUser.username !== form.username ||
        existingUser.password !== form.password
      ) {
        alert("Invalid username or password");
        return;
      }

      // login success
      alert("Login successful");
    } else {
      // 📝 SIGNUP LOGIC
      if (existingUser) {
        alert("Account already exists. Please login.");
        return;
      }

      localStorage.setItem(role, JSON.stringify(form));
      alert("Signup successful. Please login.");
      setIsLogin(true);
      return;
    }

    // navigate after successful login
    if (role === "user") navigate("/user");
    else navigate("/admin");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>{role.toUpperCase()} {isLogin ? "Login" : "Signup"}</h2>

        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button onClick={handleSubmit}>
          {isLogin ? "Login" : "Signup"}
        </button>

        <p
          onClick={() => setIsLogin(!isLogin)}
          className="toggle"
        >
          {isLogin
            ? "New user? Signup"
            : "Already have an account? Login"}
        </p>

      </div>
    </div>
  );
}

export default Auth;