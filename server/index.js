const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

require('dotenv').config();

const app = express();


// IMPORTANT
app.use(cors({
  origin: '*'
}));


app.use(express.json());


// ROUTES
app.use('/api/auth', require('./routes/auth'));
app.use('/api/sensors', require('./routes/sensors'));


// TEST
app.get('/', (req, res) => {
  res.send('Server Running');
});


// DATABASE
mongoose.connect(process.env.MONGO_URI)

.then(() => {

  console.log('MongoDB Connected');

  app.listen(5001,'0.0.0.0', () => {
    console.log('Server running on port 5001');
  });

})

.catch(err => {
  console.log('DB Error:', err);
});