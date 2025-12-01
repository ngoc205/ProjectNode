const express = require("express");
const router = express.Router();

router.get("/create", (req, res) => {
    res.render("pages/thongtinnguoinhan", {
        status: req.query.status || null
    });
});

router.post("/create", async (req, res) => {
    try {
        // Xử lý lưu đơn hàng tại đây
        console.log(req.body);

        // redirect kèm thông báo
        res.redirect("/order/create?status=success");

    } catch (error) {
        console.error(error);
        res.redirect("/order/create?status=fail");
    }
});

module.exports = router;
