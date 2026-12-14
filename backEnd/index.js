import dotenv from "dotenv";

import express from "express";
const app = express();
//const port = 3000

// app.get('/', (req, res) => {
//   res.send("Jokes");
// })
app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "joke 1",
      content: "Why did the chicken cross the road?",
    },
    {
      id: 2,
      title: "joke 2",
      content: "Why did the elephant get kicked out of the library?",
    },
    {
      id: 3,
      title: "joke 3",
      content: "Why don't scientists trust atoms?",
    },
    {
      id: 4,
      title: "joke 4",
      content: "Why did the chicken cross the road?",
    },
  ];
  res.send(jokes);
});

dotenv.config();
const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Server is running on port:${port}`);
});
