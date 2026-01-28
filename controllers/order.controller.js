const Order = require("../models/order.model");

/**
 *PLACE ORDER (User)
 */
const placeOrder = async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    if (!totalAmount) {
      return res.status(400).json({ message: "Total amount required" });
    }

    const newOrder = new Order({
      user:req.user.id,
      items,
      totalAmount,
      status: "Pending",
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });

  } catch (error) {
    console.error("Place Order Error:", error);
    res.status(500).json({ message: "Failed to place order" });
  }
};

/**
 * GET ALL ORDERS (Admin)
 */
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Get Orders Error:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

/**
 * UPDATE ORDER STATUS (Admin)
 */
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to update status" });
  }
};

/**
 * GET DASHBOARD STATS (Admin)
 */
const getOrderStats = async (req, res) => {
  try {
    const orders = await Order.find();

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    const pendingOrders = orders.filter(
      o => o.status === "Pending"
    ).length;

    const deliveredOrders = orders.filter(
      o => o.status === "Delivered"
    ).length;

    res.status(200).json({
      totalOrders,
      totalRevenue,
      pendingOrders,
      deliveredOrders,
    });

  } catch (error) {
    console.error("Stats Error:", error);
    res.status(500).json({ message: "Failed to load stats" });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};


const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



module.exports = {
  placeOrder,
  getAllOrders,
  updateOrderStatus,
  getOrderStats,getMyOrders,deleteOrder
};
