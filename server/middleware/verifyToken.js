import jwt from "jsonwebtoken";
import { createError } from "../error.js";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next(createError(401, "You are not authenticated!"));
  }
  const token = authHeader.split(' ')[1];
  if (!token) {
    return next(createError(401, "You are not authenticated!"));
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(createError(401, 'Token expired. Please login again.'));
    }
    return next(createError(403, 'Token is invalid!'));
  }
};
