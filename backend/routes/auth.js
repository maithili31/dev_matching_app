const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password, age, stack, bio } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.run(
    `INSERT INTO users (name, email, password, age, stack, bio)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, email, hashed, age, stack, bio],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "User registered" });
    }
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get(
    `SELECT * FROM users WHERE email = ?`,
    [email],
    async (err, user) => {
      if (!user) return res.status(400).json({ error: "User not found" });

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return res.status(400).json({ error: "Wrong password" });

      const token = jwt.sign({ id: user.id }, "SECRET");
      res.json({ token, user });
    }
  );
});

module.exports = router;
