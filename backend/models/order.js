import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//   customer: { type: String, required: true },
//   product: { type: String, required: true },
//   amount: { type: Number, required: true },
//   status: { type: String, default: "Pending" },
//   date: { type: String, default: new Date().toISOString().split("T")[0] }
// });

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, index: true }, // optional human-readable id
  clientId: { type: String, required: true },
  material: { type: String, required: true },
  side: { type: String }, // e.g., "left", "right", or any descriptor
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  status: { type: String, default: 'pending' }, // pending/confirmed/completed/etc
  created: { type: Date, default: Date.now },
  createdBy: { type: String }, // user id who created the order
}, { timestamps: true });
export default mongoose.model("Order", orderSchema);
