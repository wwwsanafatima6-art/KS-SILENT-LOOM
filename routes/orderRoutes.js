
const express = require("express");
const router = express.Router();
const Order = require("../controllers/orderController");

function requireAdmin(req, res, next) {
    if (req.session.isAdmin) {
        return next();
    }

    return res.status(401).json({
        message: "Please login as admin"
    });
}

router.get("/", requireAdmin, Order.getAllOrders);
router.get("/:id", Order.getOrder);
router.post("/", Order.createOrder);
router.put("/:id/status", requireAdmin, Order.updateOrderStatus);

module.exports = router;
