
const colors = {
  booked: "blue",
  "checked-in": "teal",
  "in-consultation": "orange",
  completed: "green",
  cancelled: "grey"
};

function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel
}) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-GB")
    : "";

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", margin: "15px" }}>
      <h3>Appointment: {appointmentNo}</h3>
      <p>Doctor: {doctorName}</p>
      <p>Date: {formattedDate}</p>
      <p>Time: {timeSlot}</p>
      <p>Visit Type: {visitType}</p>
      <p>Fee: ₹{fee}</p>

      {visitType === "video" && <b>VIDEO</b>}

      <p>
        Status:{" "}
        <span style={{
          background: colors[status] || "grey",
          color: "white",
          padding: "5px 10px",
          borderRadius: "12px"
        }}>
          {status}
        </span>
      </p>

      {status === "booked" && (
        <button onClick={() => onCancel(appointmentNo)}>
          Cancel
        </button>
      )}
    </div>
  );
}

export default AppointmentCard;
