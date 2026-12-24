
const express = require("express");
const router = express.Router();
const multer = require("multer");
const Order = require("../controllers/orderController");

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 5
    },
    fileFilter: function (req, file, cb) {
        if (["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG and WEBP images are allowed"));
        }
    }
});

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
router.post("/", upload.array("referenceImages", 5), Order.createOrder);
router.put("/:id/status", requireAdmin, Order.updateOrderStatus);

module.exports = router;
