const mongoose = require("mongoose");

const connectDB = async () => {
    const mongoUri = process.env.MONGO_URL || process.env.MONGO_URI;

    if (!mongoUri) {
        throw new Error("MongoDB connection string is missing. Set MONGO_URL in .env.");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB connected.");
};

module.exports = connectDB;