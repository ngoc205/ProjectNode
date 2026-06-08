// routes/order.js
const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

router.get("/order", orderController.showOrderForm);
router.post("/order/create", orderController.createOrder);

module.exports = router;
