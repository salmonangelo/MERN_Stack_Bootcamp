const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connect_db = require('./config/db');
const auth_route = require('./routes/auth.routes');
const ai_route = require('./routes/ai.routes');

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", auth_route);
app.use("/api/ai", ai_route);

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the authentication backend"
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connect_db();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error("Server startup failed:", err.message);
    }
};

startServer();
