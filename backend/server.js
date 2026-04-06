const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const monumentRoutes = require('./routes/monumentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/heritageDB';

app.use(cors());
app.use(express.json());

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// If Mongo isn't connected yet, avoid Mongoose buffering timeouts.
app.use('/api/monument', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'MongoDB not connected' });
  }
  next();
}, monumentRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

