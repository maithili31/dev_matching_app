const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/send", (req, res) => {
  const { senderId, receiverId, message } = req.body;

  db.run(
    `INSERT INTO messages (sender_id, receiver_id, message)
     VALUES (?, ?, ?)`,
    [senderId, receiverId, message],
    function () {
      res.json({ message: "Sent" });
    }
  );
});

router.get("/:u1/:u2", (req, res) => {
  db.all(
    `SELECT * FROM messages
     WHERE (sender_id = ? AND receiver_id = ?)
     OR (sender_id = ? AND receiver_id = ?)`,
    [req.params.u1, req.params.u2, req.params.u2, req.params.u1],
    (err, rows) => {
      res.json(rows);
    }
  );
});

module.exports = router;
