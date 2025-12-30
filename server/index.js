import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import * as dotenv from "dotenv";
import helmet from "helmet";
import { apiLimiter, productLimiter } from "./middleware/rateLimit.js";
import UserRouter from "./routes/User.js";
import ProductRoutes from "./routes/Products.js";
import errorHandler, { createError } from "./error.js";

dotenv.config();

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

// Apply rate limiters
app.use("/api", apiLimiter); // General rate limit for other routes
app.use("/api/products", productLimiter); // More lenient rate limit for products

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello GFG Developers",
  });
});

// Routes
app.use("/api/user/", UserRouter);
app.use("/api/products/", ProductRoutes);

// Catch-all for unknown routes
app.use((req, res, next) => {
  next(createError(404, "Not Found"));
});

// Centralized error handling middleware
app.use(errorHandler);

const connectDB = () => {
  mongoose.set("strictQuery", true);
  mongoose
    .connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    })
    .then(() => console.log("Connected to MONGO DB"))
    .catch((err) => {
      console.error("Failed to connect with MongoDB");
      console.error(err);
    });
};

const startServer = async () => {
  try {
    connectDB();
    const port = process.env.PORT || 8080;
    app.listen(port, () => console.log(`Server started on port ${port}`));
  } catch (error) {
    console.log(error);
  }
};

startServer();
