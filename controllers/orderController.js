
const Order = require("../models/orderModel");

async function getOrder(req, res) {
    try {
        const order = await Order.getById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json(order);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching order"
        });
    }
}

async function createOrder(req, res) {
    try {
        const fields = [
            "customer", "phone", "email", "city",
            "design", "fabric", "shoulder", "chest",
            "waist", "sleeve", "shirt", "trouser",
            "instructions"
        ];

        const orderData = {};

        fields.forEach(function (field) {
            orderData[field] = req.body[field];
        });

        orderData.referenceImages = (req.files || []).map(function (file) {
            return {
                data: file.buffer,
                contentType: file.mimetype
            };
        });

        const order = await Order.createOrder(orderData);

        res.status(201).json({
            _id: order._id
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating order"
        });
    }
}

async function getAllOrders(req, res) {
    try {
        const orders = await Order.getAllOrders();

        res.json(orders);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching orders"
        });
    }
}

async function updateOrderStatus(req, res) {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Stitching",
            "Quality Check",
            "Ready"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        const order = await Order.updateStatus(
            req.params.id,
            status
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json({
            message: "Order status updated successfully",
            order: order
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating order status"
        });
    }
}

module.exports = {
    getOrder,
    createOrder,
    getAllOrders,
    updateOrderStatus
};
