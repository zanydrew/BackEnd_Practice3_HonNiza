const validateQuery = (req, res, next) => {
  const { minCredits, maxCredits } = req.query;

  // Validate integer
  if (
    (minCredits && isNaN(parseInt(minCredits))) ||
    (maxCredits && isNaN(parseInt(maxCredits)))
  ) {
    return res.status(400).json({
      error: "Credits must be valid integers",
    });
  }

  // Validate range
  if (minCredits && maxCredits && parseInt(minCredits) > parseInt(maxCredits)) {
    return res.status(400).json({
      error: "minCredits cannot be greater than maxCredits",
    });
  }

  next();
};

export default validateQuery;
