
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const productsRoute = require("./routes/products");

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

// Products API
app.use("/api/products", productsRoute);

app.get("/api", (req, res) => {
    res.json({ message: "Backend is running" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
