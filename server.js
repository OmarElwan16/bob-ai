require("dotenv").config();

const express = require("express");
const OpenAI = require("openai");

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "Bob needs an API key. Add OPENAI_API_KEY to your .env file."
      });
    }

    const { messages, personality } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Please send a message first." });
    }

    const safeMessages = messages
      .filter((item) => item && ["user", "assistant"].includes(item.role))
      .slice(-20)
      .map((item) => ({
        role: item.role,
        content: String(item.content || "").slice(0, 8000)
      }));

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-5-mini",
      messages: [
        {
          role: "system",
          content:
            "You are Bob AI, a helpful, friendly, thoughtful assistant. " +
            "Adapt your tone to this user-provided personality setting: " +
            String(personality || "Friendly and helpful").slice(0, 500) +
            ". Be honest about uncertainty and keep responses clear."
        },
        ...safeMessages
      ]
    });

    const reply = response.choices?.[0]?.message?.content;
    res.json({ reply: reply || "I couldn't come up with a reply. Try again!" });
  } catch (error) {
    console.error("Bob AI request failed:", error.message);
    res.status(500).json({
      error: "Bob couldn't answer right now. Check the server settings and try again."
    });
  }
});

app.listen(port, () => {
  console.log(`Bob AI is running at http://localhost:${port}`);
});
