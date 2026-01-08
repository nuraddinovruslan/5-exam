const CustomErrorHandler = require("../utils/custom-error-handler");
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const access_token = req.cookies.access_token;
    if (!access_token) {
      return next(CustomErrorHandler.Unauthorized("Access token not found"));
    }

    const decode = jwt.verify(access_token, process.env.SECRET);
    req.user = decode;

    if (!["superadmin", "admin"].includes(req.user.role)) {
      return next(CustomErrorHandler.Forbidden("You are not admin or superadmin"));
    }
    next();

  } catch (error) {
   throw CustomErrorHandler.Unauthorized("Invalid token")
  }
};
