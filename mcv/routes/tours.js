const { Tour, Hotel, Country, Resort } = require('../models');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const tours = await Tour.findAll({
    include: [{ model: Hotel }, { model: Country }, { model: Resort }]
  });
  res.render('tours/index', { title: 'Туры', tours });
});

router.get('/add', async (req, res) => {
  const hotels = await Hotel.findAll();
  const countries = await Country.findAll();
  const resorts = await Resort.findAll();
  res.render('tours/add', { title: 'Добавить тур', hotels, countries, resorts });
});

router.post('/add', async (req, res) => {
  req.body.цена_за_человека = parseFloat(req.body.цена_за_человека);
  req.body.свободные_места = parseInt(req.body.свободные_места);
  await Tour.create(req.body);
  res.redirect('/tours');
});

router.get('/edit/:id', async (req, res) => {
  const tour = await Tour.findByPk(req.params.id);
  const hotels = await Hotel.findAll();
  const countries = await Country.findAll();
  const resorts = await Resort.findAll();
  res.render('tours/edit', { title: 'Редактировать тур', tour, hotels, countries, resorts });
});

router.post('/edit/:id', async (req, res) => {
  req.body.цена_за_человека = parseFloat(req.body.цена_за_человека);
  req.body.свободные_места = parseInt(req.body.свободные_места);
  await Tour.update(req.body, { where: { Id_Туры: req.params.id } });
  res.redirect('/tours');
});

router.post('/delete/:id', async (req, res) => {
  await Tour.destroy({ where: { Id_Туры: req.params.id } });
  res.redirect('/tours');
});

module.exports = router;