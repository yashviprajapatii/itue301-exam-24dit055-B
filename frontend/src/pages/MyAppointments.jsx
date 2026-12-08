
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import AppointmentCard from "../components/AppointmentCard";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("All");
  const [type, setType] = useState("All");

  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/appointments/my", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setAppointments(res.data))
      .catch(err => {
        if (err.response?.status === 401) {
          logout();
          navigate("/");
        } else {
          setError("Unable to load your appointments. Please try again.");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const cancelAppointment = async (id) => {
    try {
      const res = await API.patch(`/appointments/${id}/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(old =>
        old.map(a => a._id === id ? res.data : a)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Cancellation failed");
    }
  };

  const filtered = appointments.filter(a =>
    (status === "All" || a.status === status) &&
    (type === "All" || a.visitType === type)
  );

  if (loading) return <h3>Loading appointments...</h3>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>My Appointments</h2>

      <select value={status} onChange={e => setStatus(e.target.value)}>
        {["All", "booked", "checked-in", "in-consultation", "completed", "cancelled"].map(s =>
          <option key={s}>{s}</option>
        )}
      </select>

      <select value={type} onChange={e => setType(e.target.value)}>
        {["All", "in-person", "video"].map(t =>
          <option key={t}>{t}</option>
        )}
      </select>

      {filtered.map(a =>
        <AppointmentCard
          key={a._id}
          appointmentNo={a.appointmentNo}
          doctorName={a.doctorName}
          date={a.date}
          timeSlot={a.timeSlot}
          visitType={a.visitType}
          status={a.status}
          fee={a.fee}
          onCancel={() => cancelAppointment(a._id)}
        />
      )}
    </div>
  );
}

export default MyAppointments;
