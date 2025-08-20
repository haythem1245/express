const express = require("express");
const path = require("path");
const app = express();


app.set("view engine", "pug");
app.set("pages", path.join(__dirname, "pages"));


app.use(express.static(path.join(__dirname, "public")));

function checkWorkingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); 
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send("<h1>⛔ Le site est disponible uniquement du lundi au vendredi, de 9h à 17h.</h1>");
  }
}

app.use(checkWorkingHours);

// Routes
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Démarrer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
