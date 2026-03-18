const express = require('express')
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser")
const passport = require("passport");
const session = require("express-session");
const { User } = require("./models/user");

require("./service/googleAuth");

const userRoute = require("./routes/user")
const userRoutes = require("./routes/info");

const connection = require('./connection')
const app = express();
const port = process.env.PORT || 8000;
connection(process.env.MONGO_URI);

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json())
app.use(cookieParser())

app.use('/',userRoute)
app.use("/info", userRoutes);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"]
  })
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/"
  }),
  (req, res) => {

    // If user has no password → ask to set password
    if (!req.user.password) {
      return res.redirect("http://localhost:5173/set-password");
    }

    // Existing user → go directly to info page
    res.redirect("http://localhost:5173/info");
  }
);

app.post("/set-password", async (req, res) => {

  const bcrypt = require("bcrypt");

  const hashedPassword = await bcrypt.hash(req.body.password, 10);

  await User.findByIdAndUpdate(req.user._id, {
    password: hashedPassword
  });

  res.json({ message: "Password set successfully" });
});

app.listen(port,()=>{console.log("Server is Connected!")})

