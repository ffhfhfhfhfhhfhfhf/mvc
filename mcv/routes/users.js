const { User } = require('../models');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const users = await User.findAll();
  res.render('users/index', { title: 'Пользователи', users });
});

router.get('/add', (req, res) => {
  res.render('users/add', { title: 'Добавить пользователя' });
});

router.post('/add', async (req, res) => {
  await User.create(req.body);
  res.redirect('/users');
});

router.get('/edit/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  res.render('users/edit', { title: 'Редактировать пользователя', user });
});

router.post('/edit/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  await user.update(req.body);
  res.redirect('/users');
});

router.post('/delete/:id', async (req, res) => {
  await User.destroy({ where: { Id_пользователь: req.params.id } });
  res.redirect('/users');
});

module.exports = router;