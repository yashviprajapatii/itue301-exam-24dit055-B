
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const NodeCache = require("node-cache");

require("dotenv").config();

const verifyToken = require("./authMiddleware");
const User = require("./models/User");
const Appointment = require("./models/Appointment");
const eventEmitter = require("./events");

const app = express();

app.use(cors());
app.use(express.json());

// Cache for 60 seconds
const cache = new NodeCache({ stdTTL: 60 });

// Performance measurement
app.use((req, res, next) => {
  console.time(req.method + " " + req.url);

  res.on("finish", () => {
    console.timeEnd(req.method + " " + req.url);
  });

  next();
});

// Doctors data
const doctors = [
  { id: 1, name: "Dr. Rahul", specialization: "Cardiologist" },
  { id: 2, name: "Dr. Priya", specialization: "Dentist" },
  { id: 3, name: "Dr. Amit", specialization: "Dermatologist" }
];

app.get("/", (req, res) => {
  res.send("MediSlot Backend Server is Running!");
});

// Doctors API with caching
app.get("/api/doctors", (req, res) => {
  const search = req.query.search || "";

  const cachedData = cache.get(search);

  if (cachedData) {
    console.log("Cache Hit");
    return res.json(cachedData);
  }

  console.log("Cache Miss");

  const result = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(search.toLowerCase())
  );

  cache.set(search, result);
  res.json(result);
});

// User Registration
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hashedPassword });

    res.status(201).json({ message: "Registration successful" });
  } catch (error) {
    res.status(500).json({ message: "Registration failed" });
  }
});

// User Login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: "Login failed" });
  }
});

// Protected Profile
app.get("/api/profile", verifyToken, (req, res) => {
  res.json({ message: "Access granted", user: req.user });
});

// Book Appointment
app.post("/api/appointments", verifyToken, async (req, res) => {
  try {
    const { patientName, doctorName, date } = req.body;

    if (!patientName || !doctorName || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const appointmentDate = new Date(date);

    if (isNaN(appointmentDate.getTime()) || appointmentDate < new Date()) {
      return res.status(400).json({ message: "Invalid appointment date" });
    }

    const existingBooking = await Appointment.findOne({
      doctorName,
      date: appointmentDate,
      status: { $ne: "Cancelled" }
    });

    if (existingBooking) {
      return res.status(409).json({
        message: "Doctor already booked for this date"
      });
    }

    const appointment = await Appointment.create({
      patientName,
      doctorName,
      date: appointmentDate
    });

    // Emit booking event
    eventEmitter.emit("appointmentBooked", appointment);

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });
  } catch (error) {
    res.status(500).json({ message: "Booking failed" });
  }
});

// Get Appointments
app.get("/api/appointments", verifyToken, async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch appointments" });
  }
});

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });
