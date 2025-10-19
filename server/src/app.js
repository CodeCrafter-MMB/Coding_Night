// Import required packages
const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Import local modules
const { connectToDB } = require("./config/database");
const { appRouter } = require("./router/auth");
const { userRouter } = require("./router/user");

// Load environment variables
dotenv.config();

// ✅ Initialize Google Gemini AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Initialize Express app
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

// ✅ Gemini AI route (in same file)
app.post("/ask", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || prompt.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    const result = await model.generateContent(prompt);

    return res.json({
      success: true,
      answer: result.response.text(),
    });
  } catch (error) {
    console.error("Gemini Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error generating AI response",
    });
  }
});

// Other app routes
app.use("/auth", appRouter);
app.use("/user", userRouter);

// Log environment variable
console.log("SECRET_KEY:", process.env.SECRET_KEY);

// Connect to MongoDB
connectToDB()
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Could not connect to MongoDB", err));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
