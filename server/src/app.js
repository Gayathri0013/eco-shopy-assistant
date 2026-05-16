const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ success: true, message: 'Eco Shopy API is running' });
});

app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Eco Shopy API root',
    endpoints: ['/api/auth', '/api/products', '/api/cart', '/api/orders', '/api/example'],
  });
});

module.exports = app;
