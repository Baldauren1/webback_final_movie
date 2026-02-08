const axios = require("axios");

const tmdb = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: { api_key: process.env.TMDB_KEY, language: "en-US" }
});

exports.searchMovies = async (req, res, next) => {
  try {
    const query = (req.query.query || "").trim();
    if (!query) return res.status(400).json({ message: "Query is required" });

    const response = await tmdb.get("/search/movie", { params: { query } });
    res.json(response.data.results);
  } catch (err) {
    next(err);
  }
};

exports.getMovieDetails = async (req, res, next) => {
  try {
    const response = await tmdb.get(`/movie/${req.params.id}`);
    res.json(response.data);
  } catch (err) {
    next(err);
  }
};

exports.getMovieVideos = async (req, res, next) => {
  try {
    const response = await tmdb.get(`/movie/${req.params.id}/videos`);
    res.json(response.data.results);
  } catch (err) {
    next(err);
  }
};
