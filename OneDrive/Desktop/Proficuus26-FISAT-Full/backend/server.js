const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/proficuus26")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err.message));

const registrationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, required: true },
  department: { type: String, required: true },
  year: { type: String, required: true },
  gender: { type: String, required: true },
  coordinator: String,
  emergency: { type: String, required: true },
  requirements: String,
  registeredAt: { type: Date, default: Date.now }
});

const Registration = mongoose.model("Registration", registrationSchema);

app.get("/", (req, res) => res.json({ message: "Proficuus '26 registration API is running" }));

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, phone, department, year, gender, emergency } = req.body;
    if (!name || !email || !phone || !department || !year || !gender || !emergency) {
      return res.status(400).json({ message: "Please fill all required fields." });
    }

    const existing = await Registration.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "This email is already registered." });
    }

    const registration = await Registration.create(req.body);
    res.status(201).json({
      message: "Registration successful!",
      registrationId: registration._id
    });
  } catch (err) {
    res.status(500).json({ message: "Registration failed. Please try again." });
  }
});

app.get("/api/registrations", async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ registeredAt: -1 });
    res.json(registrations);
  } catch {
    res.status(500).json({ message: "Unable to fetch registrations." });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
