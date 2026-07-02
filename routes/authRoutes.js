const express = require("express");
const authMiddleware = require("../middleware/authMiddleware")

const router = express.Router();
const authController = require("../controllers/authController")
router.get("/register", (req, res) => {
    res.render("register")
});

router.get("/login", (req, res) => {
    res.render("login")
})

router.get("/dashboard", authMiddleware, (req, res) => {
    res.render("dashboard", {username: req.session.username})
})

router.post("/register", authController.register)
router.post("/login", authController.login)
module.exports = router;