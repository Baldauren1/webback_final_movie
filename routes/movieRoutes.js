const router = require("express").Router();
const { searchMovies, getMovieDetails, getMovieVideos } = require("../controllers/movieController");

router.get("/search", searchMovies);
router.get("/:id", getMovieDetails);
router.get("/:id/videos", getMovieVideos);

module.exports = router;
