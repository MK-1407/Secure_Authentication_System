require("dotenv").config();
const helmet = require("helmet");
const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const app = express();
const PORT = process.env.PORT || 3000;
const sessionMiddleware = require("./config/session")
const flash = require("connect-flash");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(sessionMiddleware);
app.use(flash())
app.use(helmet({
    contentSecurityPolicy: false
}));
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});
app.use("/", authRoutes)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    if (req.session.user_Id) {
        return res.redirect("/dashboard");
    }
    res.redirect("/login");
});

app.get("/logout", (req, res) => {
    req.session.destroy((err) => {

        if (err) {
            req.flash("error", "Logout Failed");
            return res.redirect("/dashboard");
        }

        res.clearCookie("connect.sid");

        res.redirect("/login");
    })
})

app.use((req, res) => {
    res.status(404).render("404");
});

connectDB().then(() => {
    app.listen(process.env.PORT || 3000, () => {
        console.log("Server Started")
    })
})
