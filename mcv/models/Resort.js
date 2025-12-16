module.exports = (sequelize) => {
  const { DataTypes } = sequelize.Sequelize;
  return sequelize.define('Resort', {
    Id_курорты: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    Название: { type: DataTypes.STRING, allowNull: false },
    страна_id: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: 'Курорты', timestamps: false });
};