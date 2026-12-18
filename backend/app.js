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

//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
///////////////////////// MEALS //////////////////////////////
//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
// get dos meals
app.get("/meals", async (req, res) => {
  const fileContent = await fs.readFile("./data/meals.json");
  const meals = JSON.parse(fileContent);
  res.status(200).json( meals );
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

//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
///////////////////////// USERS //////////////////////////////
//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
app.get("/users", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);
  res.status(200).json({ users });
});


//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
//////////////////// USER MEALS //////////////////////////////
//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
app.put("/user-meals", async (req, res) => {
  const { email, meals } = req.body;
  const all = JSON.parse(await fs.readFile("./data/user-meals.json"));

  const others = all.filter((m) => m.userId !== email); // os dos outros ficam
  const mine = meals.map((m) => ({ ...m, userId: email })); // marca os meus

  await fs.writeFile(
    "./data/user-meals.json",
    JSON.stringify([...others, ...mine], null, 2)
  );
  res.status(200).json({ message: "User meals updated!" });
});

// Get dos meals selecionados pelo user
app.get("/user-meals", async (req, res) => {
  const fileContent = await fs.readFile("./data/user-meals.json");
  const meals = JSON.parse(fileContent);
  const mine = meals.filter((meal) => meal.userId === req.query.email);
  res.status(200).json({ meals: mine });
});

//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
////////////////////   ORDERS   //////////////////////////////
//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
// poost das orders
app.post("/orders", async (req, res) => {
  const fileContent = await fs.readFile("./data/orders.json");
  const orders = JSON.parse(fileContent);

  const newOrder = { ...req.body, id: orders.length + 1 };
  orders.push(newOrder);

  await fs.writeFile("./data/orders.json", JSON.stringify(orders, null, 2));
  res.status(200).json({ message: "Order created!" });
});

app.put("/orders/:id", async (req, res) => {
  const orderId=Number(req.params.id);
  const newStatus = req.body.status;
  
  const fileContent = await fs.readFile("./data/orders.json");
  const orders = JSON.parse(fileContent);

  const orderToUpdate = orders.find((order) => order.id == orderId);
  
  orderToUpdate.status = newStatus

  await fs.writeFile("./data/orders.json", JSON.stringify(orders, null,2));
  res.status(200).json({ message: "Orders updated!" });
});

// Get dos meals selecionados pelo user
app.get("/orders", async (req, res) => {
  const fileContent = await fs.readFile("./data/orders.json");
  const orders = JSON.parse(fileContent);
  res.status(200).json({ orders });
});

//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
////////////////// LOGIN E REGISTRATION //////////////////////
//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////

// rota de registo
app.post("/signup", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const newUser = req.body;
  users.push(newUser);

  await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "User Inserted!" });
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
    email: login.email,
    role: login.role,
  };

  res.json(AuthUser);
});

//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////
////////////////////   OUTROS   //////////////////////////////
//////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/meals");
});