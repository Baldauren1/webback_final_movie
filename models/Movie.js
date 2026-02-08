const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  tmdbId: { type: Number, index: true },
  title: String,
  poster: String,
  releaseDate: String
});

module.exports = mongoose.model("Movie", movieSchema);
