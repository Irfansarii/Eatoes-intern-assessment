const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");


// GET with pagination + status filter
exports.getOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let filter = {};
    if (status) filter.status = status;

    const skip = (page - 1) * limit;

    const orders = await Order.find(filter)
      .populate("items.menuItem")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments(filter);

    res.json({
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      orders,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET single order
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.menuItem");

    if (!order) return res.status(404).json({ message: "Not found" });

    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// POST create order
exports.createOrder = async (req, res) => {
  try {
    const { items, customerName, tableNumber } = req.body;

    let totalAmount = 0;

    for (let item of items) {
      const menu = await MenuItem.findById(item.menuItem);
      if (!menu) return res.status(404).json({ message: "Menu item not found" });

      item.price = menu.price;
      totalAmount += menu.price * item.quantity;
    }

    const order = new Order({
      items,
      totalAmount,
      customerName,
      tableNumber,
    });

    await order.save();
    res.status(201).json(order);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// PATCH update status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Not found" });

    res.json(updated);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};