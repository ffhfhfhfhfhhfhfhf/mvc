const { Country } = require('../models');
const express = require('express');
const router = express.Router();

// GET /countries — список стран
router.get('/', async (req, res) => {
  const countries = await Country.findAll();
  res.render('countries/index', { title: 'Страны', countries });
});

// GET /countries/add — форма добавления
router.get('/add', (req, res) => {
  res.render('countries/add', { 
    title: 'Добавить страну',
    error: null,      // ✅ Обязательно
    country: {}       // ✅ Для безопасности в шаблоне
  });
});

// POST /countries/add — создание страны
router.post('/add', async (req, res) => {
  let error = null;
  try {
    await Country.create(req.body);
    return res.redirect('/countries');
  } catch (err) {
    console.error('Ошибка при создании страны:', err);
    // Проверяем, дубликат ли это
    if (err.name === 'SequelizeUniqueConstraintError') {
      error = 'Страна с таким названием уже существует';
    } else {
      error = 'Ошибка при сохранении страны';
    }
    // Передаём данные обратно, чтобы поле не очистилось
    res.render('countries/add', { 
      title: 'Добавить страну',
      error,
      country: req.body
    });
  }
});

// GET /countries/edit/:id — форма редактирования
router.get('/edit/:id', async (req, res) => {
  const country = await Country.findByPk(req.params.id);
  if (!country) {
    return res.status(404).render('404', { title: '404 — Страна не найдена' });
  }
  res.render('countries/edit', { 
    title: 'Редактировать страну',
    error: null,
    country
  });
});


router.post('/edit/:id', async (req, res) => {
  let error = null;
  try {
    const country = await Country.findByPk(req.params.id);
    if (!country) {
      return res.status(404).render('404', { title: '404 — Страна не найдена' });
    }
    await country.update(req.body);
    res.redirect('/countries');
  } catch (err) {
    console.error('Ошибка при редактировании страны:', err);
    if (err.name === 'SequelizeUniqueConstraintError') {
      error = 'Страна с таким названием уже существует';
    } else {
      error = 'Ошибка при обновлении страны';
    }
    const country = await Country.findByPk(req.params.id);
    res.render('countries/edit', { 
      title: 'Редактировать страну',
      error,
      country
    });
  }
});


router.post('/delete/:id', async (req, res) => {
  try {
    await Country.destroy({ where: { Страны_Id: req.params.id } });
  } catch (err) {
    console.error('Ошибка при удалении страны:', err);
  }
  res.redirect('/countries');
});

module.exports = router;