

exports.showOrderForm = (req, res) => {
  res.render("order", { status: null });
};

exports.createOrder = (req, res) => {
  console.log(req.body); // xem dữ liệu gửi lên
  res.render("order", { status: "success" });
};
