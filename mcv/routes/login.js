
const express = require('express');
const { User } = require('../models');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('login', { title: 'Вход', error: null });
});

router.post('/', async (req, res) => {
  let error = null; 
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email_почта: email, пароль: password } });

    if (user) {
      req.session.userId = user.Id_пользователь;
      req.session.userRole = user.role || 'user';
      req.session.userFIO = user.ФИО;
      return res.redirect('/');
    }

    error = 'Неверный email или пароль'; 

  } catch (err) {
    error = 'Ошибка сервера';
  }

  res.render('login', { title: 'Вход', error }); 
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;