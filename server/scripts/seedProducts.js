import mongoose from "mongoose";
import * as dotenv from "dotenv";
import Products from "../models/Products.js";

dotenv.config();

const products = [
  {
    title: "Classic White T-Shirt",
    name: "Essential Cotton T-Shirt",
    desc: "A comfortable and versatile white t-shirt made from 100% organic cotton. Perfect for everyday wear.",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 29.99,
      mrp: 39.99,
      off: 25
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["T-Shirts", "Casual", "Men"]
  },
  {
    title: "Slim Fit Jeans",
    name: "Modern Blue Denim",
    desc: "Classic blue denim jeans with a modern slim fit. Made from premium quality denim for durability.",
    img: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 59.99,
      mrp: 79.99,
      off: 25
    },
    sizes: ["30", "32", "34", "36"],
    category: ["Jeans", "Casual", "Men"]
  },
  {
    title: "Summer Dress",
    name: "Floral Print Maxi",
    desc: "Beautiful floral print maxi dress perfect for summer days. Made from lightweight, breathable fabric.",
    img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 49.99,
      mrp: 69.99,
      off: 29
    },
    sizes: ["XS", "S", "M", "L"],
    category: ["Dresses", "Women", "Summer"]
  },
  {
    title: "Running Shoes",
    name: "Ultra Light Runner",
    desc: "Lightweight running shoes with advanced cushioning technology. Perfect for both training and casual wear.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 89.99,
      mrp: 129.99,
      off: 31
    },
    sizes: ["7", "8", "9", "10", "11"],
    category: ["Shoes", "Sports", "Men", "Women"]
  },
  {
    title: "Leather Jacket",
    name: "Classic Bomber",
    desc: "Premium leather jacket with a classic bomber style. Features multiple pockets and adjustable cuffs.",
    img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 199.99,
      mrp: 299.99,
      off: 33
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Jackets", "Outerwear", "Men"]
  },
  {
    title: "Winter Scarf",
    name: "Wool Blend Scarf",
    desc: "Warm and stylish wool blend scarf. Perfect for cold weather, available in multiple colors.",
    img: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 24.99,
      mrp: 34.99,
      off: 29
    },
    sizes: ["One Size"],
    category: ["Accessories", "Winter", "Unisex"]
  },
  {
    title: "Smart Watch",
    name: "Fitness Tracker Pro",
    desc: "Advanced smartwatch with fitness tracking, heart rate monitoring, and smartphone notifications.",
    img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 149.99,
      mrp: 199.99,
      off: 25
    },
    sizes: ["One Size"],
    category: ["Electronics", "Accessories", "Unisex"]
  },
  {
    title: "Backpack",
    name: "Urban Explorer Pack",
    desc: "Durable and spacious backpack with multiple compartments. Perfect for daily use or travel.",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 79.99,
      mrp: 99.99,
      off: 20
    },
    sizes: ["One Size"],
    category: ["Bags", "Accessories", "Unisex"]
  },
  {
    title: "Formal Shirt",
    name: "Premium Oxford Button-Down",
    desc: "Classic Oxford button-down shirt in crisp white. Perfect for formal occasions and business attire.",
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 49.99,
      mrp: 69.99,
      off: 29
    },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: ["Shirts", "Formal", "Men"]
  },
  {
    title: "Saree",
    name: "Silk Embroidered Saree",
    desc: "Elegant silk saree with intricate embroidery. Perfect for weddings and special occasions.",
    img: "https://images.unsplash.com/photo-1583391733956-3750b5d9b09d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 199.99,
      mrp: 299.99,
      off: 33
    },
    sizes: ["Free Size"],
    category: ["Ethnic Wear", "Women", "Traditional"]
  },
  {
    title: "Kids Dress",
    name: "Floral Summer Dress",
    desc: "Adorable floral print dress for girls. Made from soft, comfortable fabric perfect for active kids.",
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 34.99,
      mrp: 49.99,
      off: 30
    },
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    category: ["Kids", "Dresses", "Girls"]
  },
  {
    title: "Sunglasses",
    name: "Aviator Style Shades",
    desc: "Classic aviator style sunglasses with UV protection. Perfect for sunny days and outdoor activities.",
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 39.99,
      mrp: 59.99,
      off: 33
    },
    sizes: ["One Size"],
    category: ["Accessories", "Eyewear", "Unisex"]
  },
  {
    title: "Winter Boots",
    name: "Waterproof Snow Boots",
    desc: "Warm and waterproof boots perfect for winter weather. Features a durable sole and warm lining.",
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 89.99,
      mrp: 129.99,
      off: 31
    },
    sizes: ["7", "8", "9", "10", "11"],
    category: ["Shoes", "Winter", "Men", "Women"]
  },
  {
    title: "Handbag",
    name: "Leather Tote Bag",
    desc: "Elegant leather tote bag with multiple compartments. Perfect for work or casual outings.",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 129.99,
      mrp: 179.99,
      off: 28
    },
    sizes: ["One Size"],
    category: ["Bags", "Accessories", "Women"]
  },
  {
    title: "Sweater",
    name: "Cashmere Blend Sweater",
    desc: "Luxurious cashmere blend sweater for ultimate comfort. Available in multiple colors.",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 79.99,
      mrp: 119.99,
      off: 33
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Sweaters", "Winter", "Men", "Women"]
  },
  {
    title: "Kids Shoes",
    name: "Light-up Sneakers",
    desc: "Fun and comfortable sneakers with light-up soles. Perfect for active kids who love to run and play.",
    img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 39.99,
      mrp: 59.99,
      off: 33
    },
    sizes: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
    category: ["Shoes", "Kids", "Boys", "Girls"]
  },
  {
    title: "Formal Blazer",
    name: "Tailored Fit Blazer",
    desc: "Classic tailored blazer in navy blue. Perfect for formal occasions and business meetings.",
    img: "https://images.unsplash.com/photo-1594938298196-6ba173b6bb0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 149.99,
      mrp: 199.99,
      off: 25
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Blazers", "Formal", "Men"]
  },
  {
    title: "Summer Hat",
    name: "Wide Brim Sun Hat",
    desc: "Stylish wide brim hat perfect for summer days. Provides excellent sun protection.",
    img: "https://images.unsplash.com/photo-1521363850460-37f1a1f0b2e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 29.99,
      mrp: 39.99,
      off: 25
    },
    sizes: ["One Size"],
    category: ["Accessories", "Hats", "Women", "Summer"]
  },
  {
    title: "Jewelry Set",
    name: "Pearl Necklace and Earrings",
    desc: "Elegant pearl necklace and earrings set. Perfect for special occasions and formal events.",
    img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 89.99,
      mrp: 129.99,
      off: 31
    },
    sizes: ["One Size"],
    category: ["Jewelry", "Accessories", "Women"]
  },
  {
    title: "Sports Bra",
    name: "High Impact Sports Bra",
    desc: "Supportive sports bra designed for high-impact activities. Features moisture-wicking fabric.",
    img: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 34.99,
      mrp: 49.99,
      off: 30
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: ["Sports", "Women", "Athletic"]
  },
  {
    title: "Men's Wallet",
    name: "Genuine Leather Wallet",
    desc: "Classic leather wallet with multiple card slots and a bill compartment. Handcrafted from genuine leather.",
    img: "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 39.99,
      mrp: 59.99,
      off: 33
    },
    sizes: ["One Size"],
    category: ["Accessories", "Wallets", "Men"]
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Clear existing products
    await Products.deleteMany({});
    console.log("Cleared existing products");

    // Insert new products
    await Products.insertMany(products);
    console.log("Added new products successfully");

    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error seeding products:", error);
  }
};

seedProducts(); 