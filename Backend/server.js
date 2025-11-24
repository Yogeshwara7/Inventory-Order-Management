const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let products = [
  { _id: "1", name: "Bag", price: 100, stock: 10 },
  { _id: "2", name: "Ranch", price: 200, stock: 15 }
];


let orders = [];
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const newProduct = { _id: Date.now().toString(), ...req.body };
  products.push(newProduct);
  res.json(newProduct);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const { productId, quantity } = req.body;

  const product = products.find((p) => p._id === productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (product.stock < quantity) {
    return res.status(400).json({ message: "Not enough stock" });
  }

  product.stock -= quantity;

  const newOrder = {
    _id: Date.now().toString(),
    items: [{ productId, quantity }],
    totalAmount: product.price * quantity,
    status: "pending",
    createdAt: new Date()
  };

  orders.push(newOrder);

  res.status(201).json(newOrder);
});

app.listen(5000, () => console.log("Server running on port 5000"));
