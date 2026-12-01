require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const connectDB = require("./config/db");
const { error_handler } = require("./middlewares/error_handler.middleware");
const { requestLogger } = require("./middlewares/logger.middleware");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());

app.use(
    cors({
        origin: ["http://localhost:5173", "http://localhost:3000"],
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
    })
);

app.use(requestLogger);
app.use(express.json());

app.get("/", (req, res) => {
    res.json({success: true, message: "Student API is running. "});
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found. "
    })
});

app.use(error_handler);

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer().catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exitCode = 1;
});