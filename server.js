const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const productsRoute = require("./routes/products");

const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "https://christianiwanejko1-art.github.io"
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    }
}));

app.use(express.json());

app.use("/api/products", productsRoute);

app.get("/api", (req, res) => {
    res.json({
        message: "Backend is running"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});