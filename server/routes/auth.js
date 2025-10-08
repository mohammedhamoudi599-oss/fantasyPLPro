const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db'); // تأكد أن ملف db.js يصدّر اتصال MySQL pool

const router = express.Router();

// تسجيل مستخدم جديد
router.post('/register', async (req, res) => {
  const { email, password, username } = req.body;
  if (!email || !password || !username) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
  }
  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (Array.isArray(existing) && existing.length > 0) {
      return res.status(400).json({ error: 'البريد الإلكتروني مستخدم مسبقًا' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hashedPassword]);
    return res.status(201).json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: 'خطأ في قاعدة البيانات' });
  }
});

// تسجيل الدخول
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
  }
  try {
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (!Array.isArray(users) || users.length === 0) {
      return res.status(400).json({ error: 'البريد الإلكتروني غير موجود' });
    }
    const user = users[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({ error: 'كلمة المرور غير صحيحة' });
    }
    // يمكنك هنا إنشاء JWT أو جلسة حسب الحاجة
    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ error: 'خطأ في قاعدة البيانات' });
  }
});

module.exports = router;
