const Review = require("../models/Review");
const Movie = require("../models/Movie");

// CREATE (private)
exports.createReview = async (req, res, next) => {
  try {
    const { tmdbId, title, poster, releaseDate, rating, comment } = req.body;

    let movie = await Movie.findOne({ tmdbId });
    if (!movie) movie = await Movie.create({ tmdbId, title, poster, releaseDate });

    const review = await Review.create({
      user: req.user.id,
      movie: movie._id,
      rating,
      comment
    });

    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
};

// READ my reviews (private)
exports.getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ user: req.user.id }).populate("movie");
    res.json(reviews);
  } catch (err) {
    next(err);
  }
};

// READ one (private)
exports.getReviewById = async (req, res, next) => {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.user.id }).populate("movie");
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json(review);
  } catch (err) {
    next(err);
  }
};

// UPDATE (private)
exports.updateReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const review = await Review.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { rating, comment },
      { new: true }
    );

    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json(review);
  } catch (err) {
    next(err);
  }
};

// DELETE (private)
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};

// PUBLIC: all reviews by tmdbId
exports.getReviewsByTmdbId = async (req, res, next) => {
  try {
    const tmdbId = Number(req.params.tmdbId);
    const movie = await Movie.findOne({ tmdbId });
    if (!movie) return res.json({ tmdbId, count: 0, averageRating: null, reviews: [] });

    const reviews = await Review.find({ movie: movie._id })
      .populate("user", "username")
      .sort({ createdAt: -1 });

    const avg =
      reviews.length === 0
        ? null
        : reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length;

    res.json({
      tmdbId,
      count: reviews.length,
      averageRating: avg ? Number(avg.toFixed(1)) : null,
      reviews
    });
  } catch (err) {
    next(err);
  }
};

exports.getMyReviewsByTmdbId = async (req, res, next) => {
  try {
    const tmdbId = Number(req.params.tmdbId);

    const movie = await Movie.findOne({ tmdbId });
    if (!movie) return res.json([]); // you haven’t written for this movie yet

    const myReviews = await Review.find({
      movie: movie._id,
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json(myReviews);
  } catch (err) {
    next(err);
  }
};
