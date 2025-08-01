const { Sequelize } = require('sequelize');


const sequelize = new Sequelize('library', 'root', '', {
  host: 'localhost',
  dialect: 'mysql', 
  logging: false,   
  define: {
    timestamps: false, 
  },
});

(async () => {
    try {
      await sequelize.authenticate();
      console.log('Database connection has been established successfully.');
    } catch (error) {
      console.error('Unable to connect to the database:', error);
    }
  })();
  
  module.exports = sequelize;