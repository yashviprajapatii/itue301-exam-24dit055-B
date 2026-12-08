
import { useEffect, useState, useContext } from "react";
import API from "../api";
import { AuthContext } from "../context/AuthContext";

const slots = [
  "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "12:30"
];

function Appointments() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("09:00");
  const [visitType, setVisitType] = useState("in-person");
  const [loading, setLoading] = useState(true);

  const { token } = useContext(AuthContext);

  useEffect(() => {
    API.get("/doctors")
      .then(res => setDoctors(res.data))
      .catch(() => alert("Could not load doctors"))
      .finally(() => setLoading(false));
  }, []);

  const selectedDoctor = doctors.find(
    d => String(d._id || d.id) === doctorId
  );

  const doctorFee = selectedDoctor?.consultationFee || 0;
  const payableFee = visitType === "video"
    ? Math.round(doctorFee * 0.8)
    : doctorFee;

  const bookAppointment = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/appointments", {
        doctorId,
        date,
        timeSlot,
        visitType
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("Appointment Booked: " + res.data.appointmentNo);
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return <h3>Loading doctors...</h3>;

  return (
    <div style={{ padding: "25px" }}>
      <h2>Book Appointment</h2>

      <form onSubmit={bookAppointment}>
        <label>Select Doctor</label>
        <select value={doctorId}
          onChange={e => setDoctorId(e.target.value)} required>
          <option value="">Choose Doctor</option>
          {doctors.map(d => (
            <option key={d._id || d.id} value={d._id || d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <br /><br />

        <label>Select Date</label>
        <input type="date" value={date}
          min={new Date().toISOString().split("T")[0]}
          onChange={e => setDate(e.target.value)} required />

        <br /><br />

        <label>Time Slot</label>
        <select value={timeSlot}
          onChange={e => setTimeSlot(e.target.value)}>
          {slots.map(s => <option key={s}>{s}</option>)}
        </select>

        <br /><br />

        <label>Visit Type</label>
        <select value={visitType}
          onChange={e => setVisitType(e.target.value)}>
          <option value="in-person">In Person</option>
          <option value="video">Video</option>
        </select>

        <h3>Payable fee: ₹{payableFee}</h3>

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
}

export default Appointments;
