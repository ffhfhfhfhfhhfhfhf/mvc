module.exports = (sequelize) => {
  const { DataTypes } = sequelize.Sequelize;
  return sequelize.define('Country', {
    Страны_Id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    Название: { type: DataTypes.STRING, allowNull: false }
  }, { tableName: 'Страны', timestamps: false });
};