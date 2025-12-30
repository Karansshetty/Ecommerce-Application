import mongoose from "mongoose";
import Products from "../models/Products.js";
import { createError } from "../error.js";

export const addProducts = async (req, res, next) => {
  try {
    const productsData = req.body;

    if (!Array.isArray(productsData)) {
      return next(
        createError(400, "Invalid request. Expected an array of products")
      );
    }

    const createdproducts = [];

    for (const productInfo of productsData) {
      const { title, name, desc, img, price, sizes, category } = productInfo;

      const product = new Products({
        title,
        name,
        desc,
        img,
        price,
        sizes,
        category,
      });
      const createdproduct = await product.save();

      createdproducts.push(createdproduct);
    }

    return res
      .status(201)
      .json({ message: "Products added successfully", createdproducts });
  } catch (err) {
    next(err);
  }
};

export const getproducts = async (req, res, next) => {
  try {
    let { categories, minPrice, maxPrice, sizes, search, discounts } = req.query;
    sizes = sizes?.split(",");
    categories = categories?.split(",");
    discounts = discounts?.split(",");

    const filter = {};

    if (categories && Array.isArray(categories)) {
      filter.category = { $in: categories };
    }

    if (minPrice || maxPrice) {
      filter["price.org"] = {};
      if (minPrice) {
        filter["price.org"]["$gte"] = parseFloat(minPrice);
      }
      if (maxPrice) {
        filter["price.org"]["$lte"] = parseFloat(maxPrice);
      }
    }

    if (sizes && Array.isArray(sizes)) {
      filter.sizes = { $in: sizes };
    }

    if (discounts && Array.isArray(discounts)) {
      filter.$or = discounts.map(discount => {
        switch(discount) {
          case "Under 10%":
            return { "price.off": { $lt: 10 } };
          case "10% - 20%":
            return { "price.off": { $gte: 10, $lt: 20 } };
          case "20% - 30%":
            return { "price.off": { $gte: 20, $lt: 30 } };
          case "30% - 40%":
            return { "price.off": { $gte: 30, $lt: 40 } };
          case "Over 40%":
            return { "price.off": { $gte: 40 } };
          default:
            return null;
        }
      }).filter(Boolean);
    }

    if (search) {
      if (filter.$or) {
        filter.$and = [
          { $or: filter.$or },
          {
            $or: [
              { title: { $regex: new RegExp(search, "i") } },
              { desc: { $regex: new RegExp(search, "i") } }
            ]
          }
        ];
        delete filter.$or;
      } else {
        filter.$or = [
          { title: { $regex: new RegExp(search, "i") } },
          { desc: { $regex: new RegExp(search, "i") } }
        ];
      }
    }

    const products = await Products.find(filter);
    return res.status(200).json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (err) {
    console.error("Error in getproducts:", err);
    return next(createError(500, "Failed to fetch products"));
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return next(createError(400, "Invalid product ID"));
    }
    const product = await Products.findById(id);
    if (!product) {
      return next(createError(404, "Product not found"));
    }
    return res.status(200).json(product);
  } catch (err) {
    return next(err);
  }
};
