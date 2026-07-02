
const User = require("../model/userModel");
const bcrypt = require("bcrypt");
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
        res.send("User Registered")
    } catch(error) {
        console.log(error)
        res.status(500).send("Internal Server Error")
    }
}