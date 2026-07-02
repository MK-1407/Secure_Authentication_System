
const User = require("../model/userModel");
const bcrypt = require("bcrypt");

exports.login = async (req, res) => {
    try {
        const { email, password} = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.send("Invalid Email or Password")
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            req.session.user_Id = user._id;
            req.session.username = user.username;
            return res.redirect("/dashboard")
        } else {
            return res.send("Invalid Email or Password")
        }
    } catch(error) {
        res.status(500).send("Internal Server Error");
        console.log(error)
    }
}

exports.register = async (req, res) => {
    try {
        const {username, email, password} = req.body;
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
    } catch(error) {
        console.log(error)
        res.status(500).send("Internal Server Error")
    }
}