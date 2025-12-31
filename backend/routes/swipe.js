const express = require("express");
const db = require("../db");

const router = express.Router();

router.post("/like", (req, res) => {
  const { userId, targetId } = req.body;

  db.run(
    `INSERT INTO likes (user_id, target_id) VALUES (?, ?)`,
    [userId, targetId],
    () => {
      db.get(
        `SELECT * FROM likes WHERE user_id = ? AND target_id = ?`,
        [targetId, userId],
        (err, match) => {
          res.json({ matched: !!match });
        }
      );
    }
  );
});

router.post("/pass", (req, res) => {
  res.json({ message: "Passed" });
});

module.exports = router;
