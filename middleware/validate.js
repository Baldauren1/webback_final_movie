module.exports = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (!error) {
    req.body = value;
    return next();
  }
  return res.status(400).json({
    message: "Validation error",
    details: error.details.map(d => d.message)
  });
};
