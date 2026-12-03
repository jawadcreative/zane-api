import express from "express";
import products from "./controllers/product.js";

const app = express();
const port = 3000;

app.get("/health", (req, res) => {
    res.json({ status: "Ok" });
});

app.get("/products", (req, res) => {
    res.json(products);
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});