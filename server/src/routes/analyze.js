import { Router } from "express";
import { analyzeMessage } from "../detector/messageDetector.js";
import { analyzeUrl } from "../detector/urlDetector.js";
import { DEMO_EXAMPLES } from "../detector/sampleData.js";

const router = Router();

// Max allowed lengths to prevent denial of service
const MAX_MESSAGE_LENGTH = 10000;
const MAX_URL_LENGTH = 2048;

/**
 * GET /api/health
 */
router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "ScamShield AI Analysis Engine",
    version: "1.0.0",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/demo-examples
 */
router.get("/demo-examples", (req, res) => {
  res.json({
    success: true,
    count: DEMO_EXAMPLES.length,
    examples: DEMO_EXAMPLES
  });
});

/**
 * POST /api/analyze-message
 */
router.post("/analyze-message", (req, res) => {
  try {
    const { message } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        success: false,
        error: "Invalid request: 'message' field is required and must be a string."
      });
    }

    const trimmed = message.trim();
    if (trimmed.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Message cannot be empty or contain only whitespace."
      });
    }

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return res.status(413).json({
        success: false,
        error: `Message exceeds maximum allowed length of ${MAX_MESSAGE_LENGTH} characters.`
      });
    }

    // PRIVACY NOTICE: We intentionally DO NOT log the submitted message content or parameters
    const result = analyzeMessage(trimmed);

    return res.json({
      success: true,
      data: result
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "An internal server error occurred while analyzing the message. Please try again."
    });
  }
});

/**
 * POST /api/analyze-url
 */
router.post("/analyze-url", (req, res) => {
  try {
    const { url } = req.body || {};

    if (!url || typeof url !== "string") {
      return res.status(400).json({
        success: false,
        error: "Invalid request: 'url' field is required and must be a string."
      });
    }

    const trimmed = url.trim();
    if (trimmed.length === 0) {
      return res.status(400).json({
        success: false,
        error: "URL cannot be empty or contain only whitespace."
      });
    }

    if (trimmed.length > MAX_URL_LENGTH) {
      return res.status(413).json({
        success: false,
        error: `URL exceeds maximum allowed length of ${MAX_URL_LENGTH} characters.`
      });
    }

    // Safely analyze purely offline without fetching
    const result = analyzeUrl(trimmed);

    return res.json({
      success: true,
      data: result
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: "An internal server error occurred while analyzing the URL."
    });
  }
});

export default router;
