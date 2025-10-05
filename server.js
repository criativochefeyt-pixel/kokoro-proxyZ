import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 10000;

app.get("/tts", async (req, res) => {
  const { text, voice = "en_us_male_01" } = req.query;
  if (!text) return res.status(400).send("Missing text parameter");

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/hexgrad/Kokoro-82M",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: text }),
      }
    );

    if (!response.ok)
      throw new Error("Request to Hugging Face failed: " + response.statusText);

    const audioBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(audioBuffer);
    res.set("Content-Type", "audio/mpeg");
    res.send(buffer);
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

app.listen(PORT, () => console.log(`✅ Kokoro proxy running on port ${PORT}`));
