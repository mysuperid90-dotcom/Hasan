const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (_req, res) => {
  res.json({
    ok: true,
    videoProviderConfigured: Boolean(process.env.VIDEO_API_URL && process.env.VIDEO_API_KEY),
    message: "Prompt generator is ready. Video API configuration is required for actual rendering."
  });
});

// Safe starter endpoint. Connect your chosen video provider here after obtaining its API docs/key.
app.post("/api/generate", (req, res) => {
  const { prompt, duration, aspectRatio } = req.body || {};
  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "A video prompt is required." });
  }
  if (!process.env.VIDEO_API_URL || !process.env.VIDEO_API_KEY) {
    return res.status(501).json({
      error: "ভিডিও তৈরির API এখনো সংযুক্ত করা হয়নি। Prompt তৈরি হয়েছে; Cloud Render বা আপনার পছন্দের AI video provider-এর API যুক্ত করতে হবে।",
      prompt,
      duration: duration || "10 seconds",
      aspectRatio: aspectRatio || "9:16"
    });
  }
  return res.status(501).json({
    error: "API credentials পাওয়া গেছে, কিন্তু provider-specific request format এখনো সেট করা হয়নি। Provider-এর API documentation অনুযায়ী integration প্রয়োজন।"
  });
});

app.listen(PORT, () => console.log(`Family Video Generator running on ${PORT}`));
