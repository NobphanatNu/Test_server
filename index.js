// index.html
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const session = require("express-session");

const app = express();
app.use(express.json());
app.use(session({ secret: "mysecret", resave: false, saveUninitialized: true }));

// เชื่อมต่อ MongoDB
mongoose.connect("mongodb://localhost:27017/LoginDemo");

// สร้าง Schema
const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});
const User = mongoose.model("User", UserSchema);

// สมัครสมาชิก
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashed });
  await user.save();
  res.send("สมัครสมาชิกสำเร็จ");
});

// ล็อกอิน
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (user && await bcrypt.compare(password, user.password)) {
    req.session.userId = user._id;
    res.send("ล็อกอินสำเร็จ"); // ตรงกับเงื่อนไขใน frontend
  } else {
    res.status(401).send("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
  }
});


app.listen(3000, () => console.log("Server running on port 3000"));
