
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    customer: String,
    phone: String,
    email: String,
    city: String,
    design: String,
    fabric: String,
    shoulder: String,
    chest: String,
    waist: String,
    sleeve: String,
    shirt: String,
    trouser: String,
    instructions: String,
    referenceImage: {
        data: Buffer,
        contentType: String
    },
    referenceImages: [{
        data: Buffer,
        contentType: String
    }],
    status: {
        type: String,
        default: "Pending",
        enum: ["Pending", "Stitching", "Quality Check", "Ready"]
    }
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);

async function getById(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return null;
    }

    return await Order.findById(id);
}

async function createOrder(data) {
    const newOrder = new Order(data);
    return await newOrder.save();
}

async function getAllOrders() {
    return await Order.find().sort({ createdAt: -1 });
}

async function updateStatus(id, status) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return null;
    }

    return await Order.findByIdAndUpdate(
        id,
        { status: status },
        { new: true, runValidators: true }
    );
}

module.exports = {
    getById,
    createOrder,
    getAllOrders,
    updateStatus
};
