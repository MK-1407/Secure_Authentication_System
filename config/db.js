const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        connection = await mongoose.connect(process.env.MONGODB_URI);

        console.log("✅ Connected to MongoDB");
        return connection
    } catch (error) {
        console.error("❌ Failed to connect to MongoDB");
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;