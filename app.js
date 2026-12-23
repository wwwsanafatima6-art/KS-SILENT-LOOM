
require("dotenv").config();

const express = require("express");
const session = require("express-session");
const app = express();
const connectDB = require("./config/db");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    }
}));

function requireAdmin(req, res, next) {
    if (req.session.isAdmin) {
        return next();
    }

    res.redirect("/login.html");
}

app.get("/admin.html", requireAdmin, (req, res) => {
    res.sendFile(__dirname + "/admin.html");
});

app.use(express.static(__dirname));

app.use("/admin", adminRoutes);
app.use("/orders", orderRoutes);

async function startServer() {
    await connectDB();

    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
}

startServer();
