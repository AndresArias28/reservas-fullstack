const app = require('./app.js');
const dotenv = require('dotenv');

// import dotenv from 'dotenv';

dotenv.config();
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
