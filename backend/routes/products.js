const express = require("express");
const { nanoid } = require("nanoid");

const router = express.Router();

let products = require("../data/products");

/**
 * Вспомогательная функция: найти товар по id (id строковый)
 */
function findById(id) {
  return products.find((p) => p.id === id) || null;
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

function isValidNumber(value) {
  return typeof value === "number" && !Number.isNaN(value) && value >= 0;
}

// GET /api/products — список товаров
router.get("/", (req, res) => {
  res.json(products);
});

// GET /api/products/:id — один товар
router.get("/:id", (req, res) => {
  const product = findById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// POST /api/products — добавить товар
router.post("/", (req, res) => {
  const { title, category, description, price, stock, rating, imageUrl } = req.body;

  if (!isNonEmptyString(title)) {
    return res.status(400).json({ error: "title is required (non-empty string)" });
  }
  if (category !== undefined && !isNonEmptyString(category)) {
    return res.status(400).json({ error: "category must be a non-empty string" });
  }
  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({ error: "description must be a string" });
  }
  const priceNum = Number(price);
  const stockNum = Number(stock);
  if (price !== undefined && !isValidNumber(priceNum)) {
    return res.status(400).json({ error: "price must be a non-negative number" });
  }
  if (stock !== undefined && !isValidNumber(stockNum)) {
    return res.status(400).json({ error: "stock must be a non-negative number" });
  }

  const newProduct = {
    id: nanoid(8),
    title: title.trim(),
    category: typeof category === "string" ? category.trim() : "Без категории",
    description: typeof description === "string" ? description.trim() : "",
    price: price !== undefined ? priceNum : 0,
    stock: stock !== undefined ? stockNum : 0,
    rating: rating !== undefined ? Number(rating) : undefined,
    imageUrl: typeof imageUrl === "string" ? imageUrl.trim() : "",
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PATCH /api/products/:id — частичное обновление
router.patch("/:id", (req, res) => {
  const product = findById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });

  const { title, category, description, price, stock, rating, imageUrl } = req.body;

  if (title !== undefined) {
    if (!isNonEmptyString(title)) {
      return res.status(400).json({ error: "title must be a non-empty string" });
    }
    product.title = title.trim();
  }
  if (category !== undefined) {
    if (!isNonEmptyString(category)) {
      return res.status(400).json({ error: "category must be a non-empty string" });
    }
    product.category = category.trim();
  }
  if (description !== undefined) {
    if (typeof description !== "string") {
      return res.status(400).json({ error: "description must be a string" });
    }
    product.description = description.trim();
  }
  if (price !== undefined) {
    const priceNum = Number(price);
    if (!isValidNumber(priceNum)) {
      return res.status(400).json({ error: "price must be a non-negative number" });
    }
    product.price = priceNum;
  }
  if (stock !== undefined) {
    const stockNum = Number(stock);
    if (!isValidNumber(stockNum)) {
      return res.status(400).json({ error: "stock must be a non-negative number" });
    }
    product.stock = stockNum;
  }
  if (rating !== undefined) product.rating = Number(rating);
  if (imageUrl !== undefined) product.imageUrl = String(imageUrl).trim();

  res.json(product);
});

// DELETE /api/products/:id — удалить товар
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  const before = products.length;
  products = products.filter((p) => p.id !== id);

  if (products.length === before) {
    return res.status(404).json({ error: "Product not found" });
  }

  // Обычно делают 204 No Content, но для наглядности вернём JSON
  res.json({ ok: true });
});

module.exports = router;
