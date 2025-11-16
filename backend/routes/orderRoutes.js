import express from "express";
import Order from "../models/order.js";
const router = express.Router();

// // Get all orders
// router.get("/", async (req, res) => {
//   const orders = await Order.find();
//   res.json(orders);
// });

// // Add a new order
// router.post("/", async (req, res) => {
//   const newOrder = new Order(req.body);
//   await newOrder.save();
//   res.status(201).json(newOrder);
// });
// GET /api/orders - list all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ created: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/orders - create a new order
router.post('/', async (req, res) => {
  try {
    const { orderId, clientId, material, side, quantity, price, status, createdBy } = req.body;

    if (!clientId || !material || quantity == null || price == null) {
      return res.status(400).json({ message: 'Missing required fields: clientId, material, quantity, price' });
    }

    const order = new Order({
      orderId: orderId || `ORD-${Date.now()}`,
      clientId,
      material,
      side,
      quantity,
      price,
      status: status || 'pending',
      createdBy,
    });

    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Optional: DELETE /api/orders/:id
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Order.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Deleted', order: removed });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;

export default router;
