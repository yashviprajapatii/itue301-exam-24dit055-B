
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("appointmentBooked", (appointment) => {
  console.log("New Appointment Booked:", appointment.patientName);
});

module.exports = eventEmitter;
