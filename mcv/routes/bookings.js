const { Booking, User, Tour, Hotel } = require('../models');
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  const bookings = await Booking.findAll({
    include: [{ model: User }, { model: Tour }, { model: Hotel }]
  });
  res.render('bookings/index', { title: 'Бронирования', bookings });
});

router.get('/add', async (req, res) => {
  const users = await User.findAll();
  const tours = await Tour.findAll();
  const hotels = await Hotel.findAll();
  res.render('bookings/add', { title: 'Добавить бронирование', users, tours, hotels });
});

router.post('/add', async (req, res) => {
  req.body.взрослые = parseInt(req.body.взрослые);
  req.body.дети = parseInt(req.body.дети);
  req.body.итоговая_цена = parseFloat(req.body.итоговая_цена);
  await Booking.create(req.body);
  res.redirect('/bookings');
});

router.get('/edit/:id', async (req, res) => {
  const booking = await Booking.findByPk(req.params.id);
  const users = await User.findAll();
  const tours = await Tour.findAll();
  const hotels = await Hotel.findAll();
  res.render('bookings/edit', { title: 'Редактировать бронирование', booking, users, tours, hotels });
});

router.post('/edit/:id', async (req, res) => {
  req.body.взрослые = parseInt(req.body.взрослые);
  req.body.дети = parseInt(req.body.дети);
  req.body.итоговая_цена = parseFloat(req.body.итоговая_цена);
  await Booking.update(req.body, { where: { Id_бронирование: req.params.id } });
  res.redirect('/bookings');
});

router.post('/delete/:id', async (req, res) => {
  await Booking.destroy({ where: { Id_бронирование: req.params.id } });
  res.redirect('/bookings');
});

module.exports = router;