const dotenv = require('dotenv');
const connectDb = require('./config/db');
const app = require('./app');
const apiRoutes = require('./routes');
const Product = require('./models/productModel');
const syncSeedProducts = require('./data/seedProducts');

dotenv.config();

app.use('/api', apiRoutes);

const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDb()
  .then(async () => {
    await syncSeedProducts(Product);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
