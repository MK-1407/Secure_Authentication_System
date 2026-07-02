require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const app = express();
const PORT = process.env.PORT || 3000;
const sessionMiddleware = require("./config/session")
app.use(express.urlencoded({ extended: true} ));
app.use(express.json());
app.use(sessionMiddleware);
app.use("/", authRoutes)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req,res) => {
    res.send("Secure Authentication System");
});

app.get("/session", (req, res) => {
    res.send(req.session);
});

app.get("/logout", (req,res) => {
    req.session.destroy()
    res.send("Logged Out")
})
connectDB().then(() => {
    app.listen(process.env.PORT || 3000, () => {
        console.log("Server Started")
    })
})