const User = require("../model/userModel");
const bcrypt = require("bcrypt");
const { validationResult } = require("express-validator");
const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

exports.login = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            req.flash("error", errors.array()[0].msg);
            return res.redirect("/login");
        }
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            req.flash("error", "Invalid Email or Password");
            return res.redirect("/login");
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            if (user.twoFactorEnabled) {

                req.session.pending2FA = user._id;

                return res.redirect("/2fa/verify");

            }
            req.session.regenerate((err) => {

                if (err) {
                    req.flash("error", "Session Error");
                    return res.redirect("/login");
                }

                req.session.user_Id = user._id;

                req.session.username = user.username;

                req.flash("success", "Login successful!");
                return res.redirect("/dashboard");

            });
        } else {
            req.flash("error", "Invalid Email or Password");
            return res.redirect("/login");
        }
    } catch (error) {
        req.flash("error", "Internal Server Error");
        console.log(error);
        return res.redirect("/login");
    }
}

exports.register = async (req, res) => {
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            req.flash("error", errors.array()[0].msg);
            return res.redirect("/register");
        }
        const { username, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 12);

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            req.flash("error", "Email already registered");
            return res.redirect("/register");
        }
        const user = new User({
            username,
            email,
            password: hashedPassword
        })
        await user.save();
        req.flash("success", "Registration successful! Please log in.");
        res.redirect("/login")
    } catch (error) {
        console.log(error)
        req.flash("error", "Internal Server Error");
        res.redirect("/register")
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
        req.flash("error", "Invalid OTP");
        return res.redirect("/2fa/setup");
    }

    user.twoFactorEnabled = true;

    user.twoFactorSecret = req.session.tempSecret;

    await user.save();

    delete req.session.tempSecret;

    req.flash("success", "2FA Enabled Successfully");
    res.redirect("/dashboard");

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

        req.flash("success", "Login successful!");
        res.redirect("/dashboard");
    } else {
        req.flash("error", "Invalid Code");
        res.redirect("/2fa/verify");
    }
}
