const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const orderRoute = require("./routes/order");
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
  secret: 'mysecret',
  resave: false,
  saveUninitialized: true
}));

// Cho phép dùng CSS, hình ảnh trong thư mục public
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ======================= ROUTES =======================

// Route Trang Chủ
app.get('/', (req, res) => {
  res.render('pages/menu', {
    currentPage: 'menu',
    username: req.session.username || null
  });
});

// Route GET Đăng Nhập
app.get('/dangnhap', (req, res) => {
  res.render('pages/dangnhap', {
    currentPage: 'dangnhap',
    username: req.session.username || null,
    error: null
  });
});

// Route POST Đăng Nhập
app.post('/dangnhap', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === '123') {
    req.session.username = username;
    return res.redirect('/');
  } else {
    return res.render('pages/dangnhap', {
      currentPage: 'dangnhap',
      username: null,
      error: 'Tên đăng nhập hoặc mật khẩu không đúng'
    });
  }
});

// Trang chủ
app.get('/', (req, res) => {
  res.render('pages/menu', {
    currentPage: 'trangchu',
    username: req.session.username || null
  });
});

// Giới thiệu
app.get('/gioithieu', (req, res) => {
  res.render('pages/gioithieu', {
    currentPage: 'gioithieu',
    username: req.session.username || null
  });
});

// Dịch vụ
app.get('/dichvu', (req, res) => {
  res.render('pages/dichvu', {
    currentPage: 'dichvu',
    username: req.session.username || null
  });
});

// Liên hệ
app.get('/lienhe', (req, res) => {
  const status = req.query.status || null; 

  res.render('pages/lienhe', {
    currentPage: 'lienhe',
    username: req.session.username || null,
    status: status
  });
});

// POST xử lý phản hồi
app.post('/feedback/send', (req, res) => {
  const { phonenumber, rating, message } = req.body;

  // TODO: Lưu phản hồi vào database
  // Đây chỉ là ví dụ đơn giản
  if (!phonenumber || !rating || !message) {
    return res.redirect('/lienhe?status=error');
  }

  // Giả lập lưu thành công
  console.log('Phản hồi mới:', { phonenumber, rating, message });
  res.redirect('/lienhe?status=success');
});

// Tuyển dụng
app.get('/tuyendung', (req, res) => {
  res.render('pages/tuyendung', {
    currentPage: 'tuyendung',
    username: req.session.username || null
  });
});

// Thông tin người nhận
app.get('/thongtinnguoinhan', (req, res) => {
  res.render('pages/thongtinnguoinhan', {
    currentPage: 'thongtinnguoinhan',
    username: req.session.username || null,
    status: null
  });
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

app.use("/order", orderRoute);

// ======================= START SERVER =======================
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
