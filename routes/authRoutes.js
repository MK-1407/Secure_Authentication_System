const express = require("express");
const authMiddleware = require("../middleware/authMiddleware")
const { registerValidator, loginValidator } = require("../validators/authValidator")
const router = express.Router();
const authController = require("../controllers/authController")
const loginLimiter = require("../middleware/rateLimiter")
const User = require("../model/userModel");

router.get("/register", (req, res) => {
    res.render("register")
});

router.get("/login", (req, res) => {
    res.render("login")
})

router.get("/dashboard", authMiddleware, (req, res) => {
    res.render("dashboard", { username: req.session.username })
})

router.get(
    "/2fa/setup",
    authMiddleware,
    authController.get2FASetup
);

router.post(
    "/2fa/setup",
    authMiddleware,
    authController.post2FASetup
);

router.get("/2fa/verify", (req, res) => {
    res.render("verify2fa")
})

router.post("/2fa/verify", authController.post2FAVerify)
router.post("/register", registerValidator, authController.register)
router.post("/login", loginLimiter, loginValidator, authController.login)
module.exports = router;