const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));

console.log("I am in server.js");
console.log("I am on earth");

app.listen(port, function () {
  console.log("server is running on port http://localhost:" + port);
});
app.use(express.static("frontend"));
app.use(express.json());
const users = [
  { id: 1, name: "John Doe", image: "john.png", gender: "male" },
  { id: 2, name: "Jane Smith", image: "jane.png", gender: "female" },
];

app.get("/api/users", (req, res) => {
  if (users.length === 0) {
    res.status(200).json({ message: "No users found" });
  }
  res.status(200).json(users);
});

app.get("/api/users/:id", (req, res) => {
  var id = Number(req.params.id);
  var index = findIndex(id);
  if (index === -1) {
    res.status(404).json({ message: "User not found" });
  }
  res.status(200).json(users[index]);
});

function findIndex(id) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      return i;
    }
  }
  return -1;
}

var newid = 3;
app.post("/api/users", (req, res) => {
  const newUser = {
    id: newid + 1,
    name: req.body.name,
    image: req.body.image,
    gender: req.body.gender,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});