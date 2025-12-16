const { Resort, Country } = require('../models');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const resorts = await Resort.findAll({
    include: [{ model: Country }]
  });
  res.render('resorts/index', { title: 'Курорты', resorts });
});

router.get('/add', async (req, res) => {
  const countries = await Country.findAll();
  res.render('resorts/add', { 
    title: 'Добавить курорт', 
    countries,
    error: null,   
    resort: {}     
  });
});

router.post('/add', async (req, res) => {
  let error = null;
  try {
    await Resort.create(req.body);
    res.redirect('/resorts');
  } catch (err) {
    console.error(err);
    error = 'Ошибка при создании курорта';
    const countries = await Country.findAll();
    res.render('resorts/add', { 
      title: 'Добавить курорт', 
      countries,
      error,
      resort: req.body
    });
  }
});
router.get('/edit/:id', async (req, res) => {
  const resort = await Resort.findByPk(req.params.id);
  const countries = await Country.findAll();
  res.render('resorts/edit', { title: 'Редактировать курорт', resort, countries });
});

router.post('/edit/:id', async (req, res) => {
  await Resort.update(req.body, { where: { Id_курорты: req.params.id } });
  res.redirect('/resorts');
});

router.post('/delete/:id', async (req, res) => {
  await Resort.destroy({ where: { Id_курорты: req.params.id } });
  res.redirect('/resorts');
});

module.exports = router;