const express = require('express');
const sequelize = require('./config');
const cors = require('cors');
const authRoute = require('./routes/authRoute');
const bookRoute = require('./routes/bookRoute');
const librarianRoute = require('./routes/librarianRoute');
const adminRoute = require('./routes/adminRoute');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
  }));

app.use('/auth', authRoute);
app.use('/books', bookRoute);
app.use('/librarian', librarianRoute);
app.use('/admin', adminRoute);

sequelize.authenticate()
  .then(() => {
    console.log('Connected to the database successfully.');
  })
  .catch((error) => {
    console.error('Unable to connect to the database:', error);
  });  

const PORT =5000;

app.listen(PORT, () => {
  console.log(`Server running on Port ${PORT}`);
})
