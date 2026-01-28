const mongoose = require ("mongoose");

const orderSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
userEmail: String,
items: [
{
productId: String,
name: String,
price: Number,
quantity: Number
}
],
totalAmount: Number,
status: {
type: String,
enum: ["Pending", "Delivered"],
default: "Pending"
}
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
