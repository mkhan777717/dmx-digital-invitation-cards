// express app configuration here.
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const templateRoutes = require("./routes/templateRoutes");
const invitationRoutes = require("./routes/invitationRoutes")
const uploadRoutes = require("./routes/uploadRoute");



const corsOption = {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}

// important packages
app.use(cors(corsOption))
app.use(express.json());
app.use(cookieParser());

// auth Routes 
app.use("/api", authRoutes);

// Templates Routes
app.use("/api", templateRoutes);

// Invitation Routes
app.use("/api", invitationRoutes);

// Upload Routes
app.use("/upload", uploadRoutes);

module.exports = app