const jwt = require("jsonwebtoken");
const customErrorHandler = require("../utils/custom-error-handler");

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return next(customErrorHandler.Unauthorized("Token required"));
    }

    const token = authHeader.split(" ")[1];
    const user = jwt.verify(token, process.env.JWT_SECRET);

    req.user = user;
    next();
  } catch (error) {
    next(customErrorHandler.Unauthorized("Invalid token"));
  }
};
