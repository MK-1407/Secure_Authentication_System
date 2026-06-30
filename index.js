require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true} ));
app.use(express.json());

app.set("view_engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req,res) => {
    res.send("Secure Authentication System");
});

app.listen(PORT, () => {
    console.log("Server running on http://project")
})