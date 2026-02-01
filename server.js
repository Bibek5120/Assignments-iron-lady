import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import OpenAI from "openai";

// ROUTES
import programRoutes from "./routes/programRoutes.js";
import leadRoutes from "./routes/leadRoutes.js";

dotenv.config();

/* =========================
   1. INITIALIZE APP
========================= */
const app = express();

/* =========================
   2. MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());

/* =========================
   3. DATABASE CONNECTION
========================= */
mongoose.connect("mongodb://127.0.0.1:27017/ironlady", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB error", err));

/* =========================
   4. CRUD ROUTES
========================= */
app.use("/programs", programRoutes);
app.use("/leads", leadRoutes);

/* =========================
   5. OPENAI SETUP
========================= */
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
You are Iron Lady’s AI Learning Journey Assistant.

Your role:
- Ask about user's background, goals, time availability, and skill level
- Recommend the most suitable Iron Lady program
- Explain learning journey step-by-step
- Answer FAQs clearly
- Be friendly, supportive, and professional
- Always guide users toward confident decisions
`;

/* =========================
   6. AI CHAT ROUTE
========================= */
app.post("/chat", async (req, res) => {
  try {
    const userText = req.body.messages
      .filter(m => m.role === "user")
      .map(m => m.content)
      .join("\n");

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: userText,
    });

    res.json({ reply: response.output_text });

  } catch (err) {
    console.error("OpenAI error:", err.code);

    const userText = req.body.messages
      .filter(m => m.role === "user")
      .map(m => m.content.toLowerCase())
      .join(" ");

    let reply = "";

    if (userText.includes("fees") || userText.includes("price")) {
      reply = `
💰 Program Fees  
Our programs are affordable and flexible.
Would you like to talk to a counselor for details?
      `;
    } 
    else if (userText.includes("duration") || userText.includes("time")) {
      reply = `
⏳ Program Duration  
• Foundation: 3 months  
• Career Accelerator: 4–6 months  
• Leadership: 6 months
      `;
    }
    else if (userText.includes("eligibility")) {
      reply = `
✅ Eligibility  
Open to students and working professionals.
Motivation matters more than background.
      `;
    }
    else {
      reply = `
Thanks for sharing 👍  
Based on your profile, the **Career Accelerator Program** is a great fit.

Would you like to know fees, duration, or eligibility?
      `;
    }

    res.json({ reply });
  }
});

/* =========================
   7. START SERVER
========================= */
app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
