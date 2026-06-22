require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const connectDB = require("./config/db");

const app = express();

// Database Connection initialization
connectDB();

// View Template Configuration parameters
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Payload Parsing Request Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Secure State Session tracking
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 }, // 24-Hour session memory duration
  }),
);

// Route Middlewares Wire-up
app.use("/", require("./routes/auth"));
app.use("/", require("./routes/tutor"));

// Index Root Route Gateway - Lands on the description overview page layout
app.get("/", (req, res) => {
  if (req.session.userId) return res.redirect("/dashboard");
  res.render("index");
});

// Global Error Handler Endpoint Catchments
app.use((req, res) => {
  res
    .status(404)
    .render("error", {
      message: "The structural page entity requested was not discovered.",
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server executing pipelines efficiently on port ${PORT}`),
);
