const User = require("../model/userModel");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

exports.login = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.send("Invalid Email or Password")
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            if (user.twoFactorEnabled) {

                req.session.pending2FA = user._id;

                return res.redirect("/2fa/verify");

            }
            req.session.regenerate((err) => {

                if (err) {
                    return res.status(500).send("Session Error");
                }

                req.session.user_Id = user._id;

                req.session.username = user.username;

                return res.redirect("/dashboard");

            });
        } else {
            return res.send("Invalid Email or Password")
        }
    } catch (error) {
        res.status(500).send("Internal Server Error");
        console.log(error)
    }
}

exports.register = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array()
            });
        }
        const { username, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 12);

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("Email already registered")
        }
        const user = new User({
            username,
            email,
            password: hashedPassword
        })
        await user.save();
        res.redirect("/login")
    } catch (error) {
        console.log(error)
        res.status(500).send("Internal Server Error")
    }
}

exports.get2FASetup = async (req, res) => {

    const user = await User.findById(req.session.user_Id);

    const secret = speakeasy.generateSecret({
        name: `Secure Login (${user.email})`
    });

    req.session.tempSecret = secret.base32;

    const qrCode = await QRCode.toDataURL(secret.otpauth_url);

    res.render("setup2fa", {
        qrCode
    });
};

exports.post2FASetup = async (req, res) => {

    const user = await User.findById(req.session.user_Id);

    const verified = speakeasy.totp.verify({

        secret: req.session.tempSecret,

        encoding: "base32",

        token: req.body.token

    });

    if (!verified) {

        return res.send("Invalid OTP");

    }

    user.twoFactorEnabled = true;

    user.twoFactorSecret = req.session.tempSecret;

    await user.save();

    delete req.session.tempSecret;

    res.send("2FA Enabled Successfully");

};

exports.post2FAVerify = async (req, res) => {
    if (!req.session.pending2FA) {
        return res.redirect("/login");
    }
    const user = await User.findById(req.session.pending2FA);

    const verified = speakeasy.totp.verify({

        secret: user.twoFactorSecret,

        encoding: "base32",

        token: req.body.token

    });
    if (verified) {
        req.session.user_Id = user._id;

        req.session.username = user.username;

        delete req.session.pending2FA;

        res.redirect("/dashboard");
    } else {
        res.send("Invalid Code")
    }
}