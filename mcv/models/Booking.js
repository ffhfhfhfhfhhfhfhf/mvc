module.exports = (sequelize) => {
  const { DataTypes } = sequelize.Sequelize;
  return sequelize.define('Booking', {
    Id_бронирование: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    пользователь_id: { type: DataTypes.INTEGER, allowNull: false },
    тур_id: { type: DataTypes.INTEGER, allowNull: false },
    взрослые: { type: DataTypes.INTEGER, allowNull: false },
    дети: { type: DataTypes.INTEGER, allowNull: false },
    итоговая_цена: { type: DataTypes.FLOAT, allowNull: false },
    дата: { type: DataTypes.STRING, allowNull: false },
    отель_id: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: 'Бронирование', timestamps: false });
};