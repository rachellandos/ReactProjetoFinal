import fs from "node:fs/promises";
import bodyParser from "body-parser";
import express from "express";

const app = express();

app.use(express.static("./images"));
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// get dos meals
app.get("/meals", async (req, res) => {
  const fileContent = await fs.readFile("./data/meals.json");
  const meals = JSON.parse(fileContent);
  res.status(200).json( meals );
});

// Get dos meals selecionados pelo user
app.get("/user-meals", async (req, res) => {
  const fileContent = await fs.readFile("./data/user-meals.json");
  const meals = JSON.parse(fileContent);
  res.status(200).json({ meals });
});

app.get("/users", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);
  res.status(200).json({ users });
});

app.put("/user-places", async (req, res) => {
  const places = req.body.places;
  await fs.writeFile("./data/user-places.json", JSON.stringify(places));
  res.status(200).json({ message: "User places updated!" });
});

// rota de registo
app.post("/signup", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const newUser = req.body;
  users.push(newUser);

  await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "User Inserted!" });
});

// rota de registo de pratos
app.post("/addMeals", async (req, res) => {
  const fileContent = await fs.readFile("./data/meals.json");
  const meals = JSON.parse(fileContent);

  const newMeal = req.body;
  meals[newMeal.type].push(newMeal);

  await fs.writeFile("./data/meals.json", JSON.stringify(meals, null, 2));
  res.status(200).json({ message: "Meals Inserted!" });
});

// rota de login
app.post("/login", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const email = req.body.email;
  const password = req.body.password;

  const login = users.find((u) => u.email === email && u.password === password);

  if (!login) {
    return res.status(422).json({
      message: "Invalid credentials.",
      errors: { credentials: "Invalid email or password entered." },
    });
  }

  const AuthUser = {
    name: login.name,
    role: login.role,
  };

  res.json(AuthUser);
});

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/places");
});