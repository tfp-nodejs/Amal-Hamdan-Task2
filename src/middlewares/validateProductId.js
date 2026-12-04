const validateProductId = (req, res, next) => {
  const { id } = req.params;

  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return res
      .status(400)
      .json({ error: "Invalid product ID. It must be a positive integer." });
  }

  next();
};

module.exports = validateProductId;