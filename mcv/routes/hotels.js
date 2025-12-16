const { Hotel, Resort } = require('../models');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const hotels = await Hotel.findAll({
    include: [{ model: Resort }]
  });
  res.render('hotels/index', { title: 'Отели', hotels });
});

router.get('/add', async (req, res) => {
  const resorts = await Resort.findAll();
  res.render('hotels/add', { 
    title: 'Добавить отель', 
    resorts,
    error: null,     
    hotel: {}        
  });
});
router.post('/add', async (req, res) => {
  let error = null;
  try {
    req.body.звезды = parseInt(req.body.звезды);
    await Hotel.create(req.body);
    return res.redirect('/hotels');
  } catch (err) {
    console.error(err);
    error = 'Ошибка при создании отеля';
    const resorts = await Resort.findAll();
    res.render('hotels/add', { 
      title: 'Добавить отель', 
      resorts,
      error,
      hotel: req.body 
    });
  }
});
router.get('/edit/:id', async (req, res) => {
  const hotel = await Hotel.findByPk(req.params.id);
  const resorts = await Resort.findAll();
  res.render('hotels/edit', { title: 'Редактировать отель', hotel, resorts });
});

router.post('/edit/:id', async (req, res) => {
  req.body.звезды = parseInt(req.body.звезды);
  await Hotel.update(req.body, { where: { Id_отели: req.params.id } });
  res.redirect('/hotels');
});

router.post('/delete/:id', async (req, res) => {
  await Hotel.destroy({ where: { Id_отели: req.params.id } });
  res.redirect('/hotels');
});

module.exports = router;