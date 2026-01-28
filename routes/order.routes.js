const express = require("express");
const { placeOrder, getAllOrders, updateOrderStatus, getMyOrders, getOrderStats, deleteOrder } = require("../controllers/order.controller");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// USER – place order
router.post("/", authMiddleware(), placeOrder);

// USER – get own orders
router.get("/my", authMiddleware(), getMyOrders);

// ADMIN – get all orders
router.get("/all", authMiddleware(["admin"]), getAllOrders);

// ADMIN – update order status
router.put("/:id/status", authMiddleware(["admin"]), updateOrderStatus);

// ADMIN – dashboard stats
router.get("/stats", authMiddleware(["admin"]), getOrderStats);

// ADMIN - delete orders
router.delete("/:id",authMiddleware(["admin"]),deleteOrder);


module.exports = router;