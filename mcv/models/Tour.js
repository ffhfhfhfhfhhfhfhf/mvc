module.exports = (sequelize) => {
  const { DataTypes } = sequelize.Sequelize;
  return sequelize.define('Tour', {
    Id_Туры: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    отель_id: { type: DataTypes.INTEGER, allowNull: false },
    дата_начала: { type: DataTypes.STRING, allowNull: false },
    дата_окончания: { type: DataTypes.STRING, allowNull: false },
    цена_за_человека: { type: DataTypes.FLOAT, allowNull: false },
    свободные_места: { type: DataTypes.INTEGER, allowNull: false },
    статус: { type: DataTypes.STRING, allowNull: false },
    id_страна: { type: DataTypes.INTEGER, allowNull: false },
    id_курорт: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: 'Туры', timestamps: false });
};