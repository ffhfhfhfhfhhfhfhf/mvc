
const express = require('express');
const { User } = require('../models');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('register', { title: 'Регистрация', error: null });
});

router.post('/', async (req, res) => {
  let error = null; 

  const { email, password, phone, fio } = req.body;

  if (!email || !password || !phone || !fio) {
    error = 'Все поля обязательны'; 
    return res.render('register', { title: 'Регистрация', error });
  }

  try {
    await User.create({
      email_почта: email,
      пароль: password,
      телефон: phone,
      ФИО: fio
    });
    res.redirect('/login');
  } catch (err) {
    console.error(err);
    error = 'Пользователь с таким email уже существует';
    res.render('register', { title: 'Регистрация', error });
  }
});

module.exports = router;