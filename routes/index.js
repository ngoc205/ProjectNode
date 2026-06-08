const express = require('express');
const router = express.Router();

// Trang chủ
router.get('/', (req, res) => {
  res.render('pages/menu', { currentPage: 'menu', username: req.session.username });
});

// Các trang khác
router.get('/gioithieu', (req, res) => {
  res.render('pages/gioithieu', { currentPage: 'gioithieu', username: req.session.username });
});

router.get('/dichvu', (req, res) => {
  res.render('pages/dichvu', { currentPage: 'dichvu', username: req.session.username });
});

router.get('/lienhe', (req, res) => {
  res.render('pages/lienhe', { currentPage: 'lienhe', username: req.session.username });
});

router.get('/tuyendung', (req, res) => {
   res.render('pages/tuyendung', { currentPage: 'tuyendung', username: req.session.username });
});

// GET trang đăng nhập
router.get('/dangnhap', (req, res) => {
    res.render('pages/dangnhap', {
        session: req.session || {},  // truyền session
        currentPage: 'dangnhap'
    });
});

// POST đăng nhập
router.post('/dangnhap', (req, res) => {
    const { username, pass } = req.body;

    // TODO: kiểm tra đăng nhập với DB
    if (username === 'admin' && pass === '123') { // ví dụ tạm
        req.session.username = username;
        res.redirect('/'); // về trang chủ sau khi đăng nhập thành công
    } else {
        res.render('pages/dangnhap', {
            session: req.session || {},
            currentPage: 'dangnhap',
            error: 'Tên đăng nhập hoặc mật khẩu không đúng!'
        });
    }
});


// GET trang đăng ký
router.get('/dangki', (req, res) => {
    res.render('pages/dangki', {
        session: req.session || {},
        currentPage: 'dangki',
        error: null,
        success: null
    });
});

// POST xử lý đăng ký
router.post('/dangki', (req, res) => {
    const { username, address, email, phone, pass } = req.body;

    // TODO: Lưu thông tin vào DB
    // Đây chỉ là ví dụ kiểm tra đơn giản
    if (!username || !email || !pass) {
        return res.render('pages/dangki', {
            session: req.session || {},
            currentPage: 'dangki',
            error: 'Vui lòng điền đầy đủ thông tin!',
            success: null
        });
    }

    // Giả lập thành công
    res.render('pages/dangki', {
        session: req.session || {},
        currentPage: 'dangki',
        error: null,
        success: 'Đăng ký thành công! Bạn có thể đăng nhập ngay.'
    });
});


// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;



