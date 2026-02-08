const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
  getReviewsByTmdbId,
  getMyReviewsByTmdbId
} = require("../controllers/reviewController");

router.post("/", auth, createReview);
router.get("/", auth, getReviews);

// public
router.get("/movie/:tmdbId", getReviewsByTmdbId);
router.get("/my/movie/:tmdbId", auth, getMyReviewsByTmdbId);

// private by id
router.get("/:id", auth, getReviewById);
router.put("/:id", auth, updateReview);
router.delete("/:id", auth, deleteReview);

module.exports = router;
