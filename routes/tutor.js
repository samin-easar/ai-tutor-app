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

/* 
  NOTE: We removed the global router.use(protectRoute) line from here.
  Instead, we pass 'protectRoute' directly into individual routes below.
  This stops it from intercepting and blocking the main Home Page layout!
*/

// GET Dashboard Layout (Protected)
router.get("/dashboard", protectRoute, async (req, res) => {
  res.render("dashboard", {
    username: req.session.username,
    path: "dashboard",
  });
});

// GET Live Chat UI (Protected)
router.get("/tutor", protectRoute, async (req, res) => {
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

// POST Real-time API message routing pipeline (Protected)
router.post("/tutor/message", protectRoute, async (req, res) => {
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

// GET Conversation History List view (Protected)
router.get("/history", protectRoute, async (req, res) => {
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

// POST Delete Single Conversation Node (Protected)
router.post("/history/delete/:id", protectRoute, async (req, res) => {
  try {
    await Chat.deleteOne({ _id: req.params.id, userId: req.session.userId });
    res.redirect("/history");
  } catch (err) {
    res.redirect("/history");
  }
});

// GET Profile Settings Layout Configuration panel (Protected)
router.get("/profile", protectRoute, async (req, res) => {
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
