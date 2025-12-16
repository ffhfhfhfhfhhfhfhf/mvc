
module.exports = (sequelize) => {
  const { DataTypes } = sequelize.Sequelize;
  return sequelize.define('User', {
    Id_пользователь: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email_почта: { type: DataTypes.STRING, allowNull: false, unique: true },
    телефон: { type: DataTypes.STRING, allowNull: false },
    ФИО: { type: DataTypes.STRING, allowNull: false },
    пароль: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.STRING, defaultValue: 'user' } 
  }, { tableName: 'Пользователь', timestamps: false });
};