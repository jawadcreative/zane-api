import express from "express";
import products from "./controllers/product.js";

const app = express();
const port = 3000;

app.get("/health", (req, res) => {
    res.json({ status: "Ok" });
});

app.get("/api/products", (req, res) => {
    res.json(products);
});

app.get("/api/products/:id", (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find((p) => p.id === productId);
    res.json(product || { message: 404 });
})

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});