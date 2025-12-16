
const express = require('express');
const path = require('path');
const ejs = require('ejs');
const session = require('express-session');

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'tour-agency-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


const models = require('./models');
const { User } = models;
const sequelize = models.sequelize;

app.use((req, res, next) => {
  res.locals.currentUser = req.session.userId ? {
    id: req.session.userId,
    FIO: req.session.userFIO,
    role: req.session.userRole
  } : null;
  next();
});


app.use('/login', require('./routes/login'));
app.use('/register', require('./routes/register'));
app.use('/users', require('./routes/users'));
app.use('/bookings', require('./routes/bookings'));
app.use('/tours', require('./routes/tours'));
app.use('/hotels', require('./routes/hotels'));
app.use('/countries', require('./routes/countries'));
app.use('/resorts', require('./routes/resorts'));


const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
};

app.use((req, res, next) => {
  if (['/login', '/register', '/public'].some(path => req.path.startsWith(path))) {
    return next();
  }
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
});

app.get('/', requireAuth, async (req, res) => {
  const mainContent = `
    <div class="container">
      <h2>Добро пожаловать в систему управления турами!</h2>
      <p>Выберите таблицу из меню навигации вверху, чтобы начать работу.</p>
      <div class="actions">
        <a href="/users" class="btn btn-primary">Пользователи</a>
        <a href="/bookings" class="btn btn-secondary">Бронирования</a>
        <a href="/tours" class="btn">Туры</a>
        <a href="/hotels" class="btn">Отели</a>
        <a href="/countries" class="btn">Страны</a>
        <a href="/resorts" class="btn">Курорты</a>
      </div>
    </div>
  `;

  res.render('index', {
    title: 'Главная',
    body: mainContent
  });
});


app.use((req, res) => {
  res.status(404).render('404', { title: '404 — Страница не найдена' });
});


sequelize.sync({ alter: true }).then(async () => {

  const count = await User.count();
  if (count === 0) {
    await User.create({
      email_почта: 'admin@test.com',
      телефон: '+70000000000',
      ФИО: 'Администратор',
      пароль: 'admin123'
    });
    console.log(' Создан админ: admin@test.com / admin123');
  }

  app.listen(PORT, () => {
    console.log(` Сервер запущен: http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('❌ Ошибка БД:', err);
});