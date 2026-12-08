
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { token, role, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: "15px", background: "#495057" }}>
      <Link to="/" style={{ color: "white", marginRight: "15px" }}>Login</Link>
      {token && (
        <>
          <Link to="/book" style={{ color: "white", marginRight: "15px" }}>Book Appointment</Link>
          <Link to="/my-appointments" style={{ color: "white", marginRight: "15px" }}>My Appointments</Link>
          {role === "doctor" && (
            <Link to="/doctor" style={{ color: "white", marginRight: "15px" }}>Doctor Panel</Link>
          )}
          <button onClick={logout}>Logout</button>
        </>
      )}
    </nav>
  );
}

export default Navbar;
