const db = require("./db");
const bcrypt = require("bcrypt");

const users = [
  {
    name: "Aman",
    email: "aman@gmail.com",
    password: "1234",
    age: 23,
    stack: "MERN",
    bio: "Tabs over spaces"
  },
  {
    name: "Riya",
    email: "riya@gmail.com",
    password: "1234",
    age: 22,
    stack: "Python",
    bio: "ML, coffee, late nights"
  },
  {
    name: "Kunal",
    email: "kunal@gmail.com",
    password: "1234",
    age: 25,
    stack: "Java",
    bio: "Backend first, emotions later"
  },
  {
    name: "Sneha",
    email: "sneha@gmail.com",
    password: "1234",
    age: 24,
    stack: "React",
    bio: "Frontend is my love language"
  },
  {
    name: "Arjun",
    email: "arjun@gmail.com",
    password: "1234",
    age: 26,
    stack: "C++",
    bio: "Competitive coder | midnight bugs"
  },
  {
    name: "Neha",
    email: "neha@gmail.com",
    password: "1234",
    age: 23,
    stack: "Flutter",
    bio: "Cross-platform romantic"
  },
  {
    name: "Rohit",
    email: "rohit@gmail.com",
    password: "1234",
    age: 27,
    stack: "Go",
    bio: "Performance over everything"
  },
  {
    name: "Pooja",
    email: "pooja@gmail.com",
    password: "1234",
    age: 22,
    stack: "Data Science",
    bio: "Datasets > people"
  }
];

(async () => {
  for (const user of users) {
    const hashed = await bcrypt.hash(user.password, 10);

    db.run(
      `INSERT OR IGNORE INTO users (name, email, password, age, stack, bio)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        user.name,
        user.email,
        hashed,
        user.age,
        user.stack,
        user.bio
      ]
    );
  }

  console.log("✅ Users seeded successfully");
})();
