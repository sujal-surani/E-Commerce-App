import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  function handleAdmin() {
    if (user === "admin" && pass === "admin123") {
      navigate("/adminpanel");
    } else {
      alert("Invalid Admin Login");
    }
  }

  return (
    <div>
      <h2>Admin Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUser(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPass(e.target.value)}
      />

      <button onClick={handleAdmin}>Login</button>
    </div>
  );
}

export default AdminLogin;