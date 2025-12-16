module.exports = (sequelize) => {
  const { DataTypes } = sequelize.Sequelize;
  return sequelize.define('Hotel', {
    Id_отели: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    название: { type: DataTypes.STRING, allowNull: false },
    звезды: { type: DataTypes.INTEGER, allowNull: false },
    курорт_id: { type: DataTypes.INTEGER, allowNull: false },
    описание: { type: DataTypes.STRING },
    фото: { type: DataTypes.STRING }
  }, { tableName: 'Отели', timestamps: false });
};