const { Sequelize } = require('sequelize');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false
});

const User = require('./User')(sequelize);
const Booking = require('./Booking')(sequelize);
const Tour = require('./Tour')(sequelize);
const Hotel = require('./Hotel')(sequelize);
const Country = require('./Country')(sequelize);
const Resort = require('./Resort')(sequelize);

User.hasMany(Booking, { foreignKey: 'пользователь_id' });
Booking.belongsTo(User, { foreignKey: 'пользователь_id' });

Tour.hasMany(Booking, { foreignKey: 'тур_id' });
Booking.belongsTo(Tour, { foreignKey: 'тур_id' });

Hotel.hasMany(Booking, { foreignKey: 'отель_id' });
Booking.belongsTo(Hotel, { foreignKey: 'отель_id' });

Hotel.belongsTo(Resort, { foreignKey: 'курорт_id' });
Resort.hasMany(Hotel, { foreignKey: 'курорт_id' });

Country.hasMany(Resort, { foreignKey: 'страна_id' });
Resort.belongsTo(Country, { foreignKey: 'страна_id' });

Tour.belongsTo(Hotel, { foreignKey: 'отель_id' });
Tour.belongsTo(Country, { foreignKey: 'id_страна' });
Tour.belongsTo(Resort, { foreignKey: 'id_курорт' });

const models = {
  sequelize,
  Sequelize,
  User,
  Booking,
  Tour,
  Hotel,
  Country,
  Resort
};

module.exports = models;