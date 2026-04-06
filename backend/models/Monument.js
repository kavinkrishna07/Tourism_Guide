const mongoose = require('mongoose');

const MonumentSchema = new mongoose.Schema({
  id: {
    type: String,
    unique: true,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  timeline: [
    {
      year: { type: String, required: true },
      image: { type: String, required: true },
      englishText: { type: String, required: true },
      tamilText: { type: String, required: true },
    },
  ],
});

const Monument = mongoose.model('Monument', MonumentSchema);

module.exports = Monument;

