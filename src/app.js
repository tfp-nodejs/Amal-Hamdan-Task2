const express = require("express");
const products = require("./data/products");
const logger = require("./middlewares/logger");
const validateProductId = require("./middlewares/validateProductId");

const app = express();
const PORT = 5000;

app.use(logger);

app.get("/products", (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(products);
});

app.get("/products/:id", validateProductId, (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});