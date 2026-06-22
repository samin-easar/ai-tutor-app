const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");

// GET Sign Up Page
router.get("/signup", (req, res) => {
  if (req.session.userId) return res.redirect("/dashboard");
  res.render("signup", { error: null });
});

// POST Sign Up Processing
router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;
  try {
    let userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.render("signup", {
        error: "Username or Email already registered.",
      });
    }

    // Salt and Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    req.session.userId = newUser._id;
    req.session.username = newUser.username;
    res.redirect("/dashboard");
  } catch (err) {
    res.render("signup", {
      error: "An error occurred during registration. Try again.",
    });
  }
});

// GET Login Page
router.get("/login", (req, res) => {
  if (req.session.userId) return res.redirect("/dashboard");
  res.render("login", { error: null });
});

// POST Login Processing
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.render("login", { error: "Invalid Email or Password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render("login", { error: "Invalid Email or Password." });
    }

    req.session.userId = user._id;
    req.session.username = user.username;
    res.redirect("/dashboard");
  } catch (err) {
    res.render("login", { error: "An error occurred during login." });
  }
});

// GET Logout Processing
router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    res.redirect("/");
  });
});

module.exports = router;
