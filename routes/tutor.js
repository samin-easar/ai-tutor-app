const express = require("express");
const router = express.Router();
// Import the updated Google GenAI SDK
const { GoogleGenAI } = require("@google/genai");
const User = require("../models/User");
const Chat = require("../models/Chat");

// Initialize the modern Gemini API Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Auth Middleware protection layer
const protectRoute = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  next();
};

// Apply protection to all app management views
router.use(protectRoute);

// GET Dashboard Layout
router.get("/dashboard", async (req, res) => {
  res.render("dashboard", {
    username: req.session.username,
    path: "dashboard",
  });
});

// GET Live Chat UI
router.get("/tutor", async (req, res) => {
  const chatId = req.query.chatId;
  let activeChat = null;

  if (chatId) {
    activeChat = await Chat.findOne({
      _id: chatId,
      userId: req.session.userId,
    });
  }

  res.render("tutor", {
    username: req.session.username,
    activeChat: activeChat,
    path: "newchat",
  });
});

// POST Real-time API message routing pipeline
router.post("/tutor/message", async (req, res) => {
  const { message, chatId } = req.body;
  if (!message || message.trim() === "") {
    return res.status(400).json({ error: "Message content cannot be blank" });
  }

  try {
    let currentChat;
    if (chatId) {
      currentChat = await Chat.findOne({
        _id: chatId,
        userId: req.session.userId,
      });
    }

    if (!currentChat) {
      const titleString =
        message.length > 30 ? message.substring(0, 30) + "..." : message;
      currentChat = new Chat({
        userId: req.session.userId,
        title: titleString,
        messages: [],
      });
    }

    // Push User Message
    currentChat.messages.push({ sender: "user", text: message });

    // Generate context strings from the conversation log
    const historyText = currentChat.messages
      .map((msg) => `${msg.sender === "user" ? "User" : "Tutor"}: ${msg.text}`)
      .join("\n");

    // Call the new SDK generation method with the modern stable model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are an expert academic AI tutor. Continue the conversation context below naturally:\n\n${historyText}\nTutor:`,
    });

    const aiResponse = response.text;

    // Push AI Response
    currentChat.messages.push({ sender: "ai", text: aiResponse });
    currentChat.updatedAt = Date.now();
    await currentChat.save();

    res.json({
      response: aiResponse,
      chatId: currentChat._id,
    });
  } catch (error) {
    console.error("Gemini API Pipeline Error: ", error);
    res.status(500).json({ error: "Failed to extract automated AI response." });
  }
});

// GET Conversation History List view
router.get("/history", async (req, res) => {
  try {
    const conversations = await Chat.find({ userId: req.session.userId }).sort({
      updatedAt: -1,
    });
    res.render("history", {
      username: req.session.username,
      conversations,
      path: "history",
    });
  } catch (err) {
    res.redirect("/dashboard");
  }
});

// POST Delete Single Conversation Node
router.post("/history/delete/:id", async (req, res) => {
  try {
    await Chat.deleteOne({ _id: req.params.id, userId: req.session.userId });
    res.redirect("/history");
  } catch (err) {
    res.redirect("/history");
  }
});

// GET Profile Settings Layout Configuration panel
router.get("/profile", async (req, res) => {
  try {
    const user = await User.findById(req.session.userId);
    res.render("profile", {
      username: req.session.username,
      user,
      path: "profile",
    });
  } catch (err) {
    res.redirect("/dashboard");
  }
});

module.exports = router;
