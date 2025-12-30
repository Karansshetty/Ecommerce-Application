import rateLimit from "express-rate-limit";

// Skip rate limiting in development mode
const isDev = process.env.NODE_ENV !== "production";

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Increase this number for development
  message: "Too many requests from this IP, please try again later",
  skip: (req, res) => isDev
});

export const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit each IP to 5 login attempts per hour
  message: "Too many login attempts, please try again later",
});

export const productLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3000, // Increase this number for development
  message: "Too many product requests from this IP, please try again later",
  skip: (req, res) => isDev
});