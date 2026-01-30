const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://rakir7329:rakir73297329@cluster0.pjugv0m.mongodb.net/fullstack?retryWrites=true&w=majority");


const Project = require("./models/Project");
const Client = require("./models/Client");
const Contact = require("./models/Contact");
const Subscriber = require("./models/Subscriber");

// Projects
app.get("/api/projects", async (req, res) => {
  res.json(await Project.find());
});

app.post("/api/projects", async (req, res) => {
  res.json(await Project.create(req.body));
});

// Clients
app.get("/api/clients", async (req, res) => {
  res.json(await Client.find());
});

app.post("/api/clients", async (req, res) => {
  res.json(await Client.create(req.body));
});

// Contact form
app.post("/api/contact", async (req, res) => {
  res.json(await Contact.create(req.body));
});

app.get("/api/contact", async (req, res) => {
  res.json(await Contact.find());
});

// Newsletter
app.post("/api/subscribe", async (req, res) => {
  res.json(await Subscriber.create(req.body));
});

app.get("/api/subscribe", async (req, res) => {
  res.json(await Subscriber.find());
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
