import express from "express";
import cors from "cors";
import analyzeRouter from "./routes/analyze.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for development and frontend communication
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Strictly limit payload size to 50KB to prevent abuse
app.use(express.json({ limit: "50kb" }));

// Route handlers
app.use("/api", analyzeRouter);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Endpoint '${req.originalUrl}' not found on this server.`
  });
});

// Central error handler
app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      error: "Payload too large. Maximum allowed size is 50KB."
    });
  }
  
  return res.status(500).json({
    success: false,
    error: "Internal server error."
  });
});

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`[ScamShield AI] Backend server listening on http://localhost:${PORT}`);
  });
}

export default app;
