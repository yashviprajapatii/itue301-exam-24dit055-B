
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", { email, password });

      login({ email }, res.data.token, role);
      alert("Login Successful!");

      navigate(role === "doctor" ? "/doctor" : "/book");
    } catch (error) {
      alert("Login Failed!");
    }
  };

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>MediSlot Patient Login</h2>

      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} required />
        <br /><br />

        <input type="password" placeholder="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} required />
        <br /><br />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
