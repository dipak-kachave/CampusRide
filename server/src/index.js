const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db");

// Load environment variables (supports running from repo root or /server)
dotenv.config({ path: path.join(__dirname, "../.env") });
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors({
  origin: "*", // allow all in dev
  credentials: true
}));
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Routes
const campusConfig = require("./config/campus");
const startExpireRidesJob = require("./jobs/expireRidesJob");

app.get("/api/locations", (req, res) => {
  res.json({
    success: true,
    locations: campusConfig.pickupPoints,
    config: {
      minPricePerSeat: campusConfig.minPricePerSeat,
      maxPricePerSeat: campusConfig.maxPricePerSeat,
      maxSeats: campusConfig.maxSeats,
      cancellationWindowMinutes: campusConfig.cancellationWindowMinutes,
      cancellationFlagThreshold: campusConfig.cancellationFlagThreshold,
    },
  });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/vehicles", require("./routes/vehicleRoutes"));
app.use("/api/rentals", require("./routes/rentalRoutes"));
app.use("/api/rides", require("./routes/rideRoutes"));
app.use("/api/buses", require("./routes/busRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/ratings", require("./routes/ratingRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// Start background cron jobs
startExpireRidesJob();

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "CampusRide API",
    institution: "R. C. Patel Institute of Technology (RCPIT), Shirpur",
    timestamp: new Date().toISOString(),
  });
});

// Serve frontend client build in production
const clientDist = path.join(__dirname, "../../client/dist");
app.use(express.static(clientDist));
app.get("*", (req, res) => {
  if (req.path.startsWith("/api")) {
    return res.status(404).json({ error: "API endpoint not found" });
  }
  res.sendFile(path.join(clientDist, "index.html"), (err) => {
    if (err) {
      res.status(200).send("CampusRide API Server is running. Build frontend with 'npm run build' inside /client.");
    }
  });
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`  CampusRide API Server running on port ${PORT}`);
  console.log(`  Health: http://localhost:${PORT}/api/health`);
  console.log(`=========================================`);
});
