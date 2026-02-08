module.exports = (err, req, res, next) => {
  console.error(err);

  const status = err.response?.status || 500;
  const message =
    err.response?.data?.status_message ||
    err.message ||
    "Server error";

  res.status(status).json({ message });
};
