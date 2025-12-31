const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const swipeRoutes = require("./routes/swipe");
const chatRoutes = require("./routes/chat");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/swipe", swipeRoutes);
app.use("/chat", chatRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

const userRoutes = require("./routes/users");
app.use("/users", userRoutes);
