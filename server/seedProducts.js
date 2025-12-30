import mongoose from "mongoose";
import * as dotenv from "dotenv";
import Products from "./models/Products.js";

dotenv.config();

const products = [
  // Original 20 products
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
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 59.99,
      mrp: 79.99,
      off: 25
    },
    sizes: ["30", "32", "34", "36"],
    category: ["Jeans", "Casual", "Men"]
  },
  // ... (include all your original 20 products here)

  // Additional 80 products
  {
    title: "Yoga Pants",
    name: "High-Waisted Leggings",
    desc: "Stretchy and comfortable yoga pants with high waist for full coverage during workouts.",
    img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 34.99,
      mrp: 49.99,
      off: 30
    },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: ["Activewear", "Women", "Yoga"]
  },
  {
    title: "Denim Jacket",
    name: "Classic Blue Denim Jacket",
    desc: "Timeless denim jacket with multiple pockets and comfortable fit for all seasons.",
    img: "https://images.unsplash.com/photo-1604176354204-9268737828e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 69.99,
      mrp: 89.99,
      off: 22
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Jackets", "Casual", "Unisex"]
  },
  {
    title: "Wireless Earbuds",
    name: "Bluetooth 5.0 Earbuds",
    desc: "High-quality wireless earbuds with crystal clear sound and long battery life.",
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 79.99,
      mrp: 99.99,
      off: 20
    },
    sizes: ["One Size"],
    category: ["Electronics", "Audio", "Accessories"]
  },
  {
    title: "Cotton Socks Pack",
    name: "Breathable Ankle Socks",
    desc: "Pack of 6 comfortable cotton socks for daily wear with cushioned soles.",
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 19.99,
      mrp: 29.99,
      off: 33
    },
    sizes: ["S/M", "L/XL"],
    category: ["Accessories", "Socks", "Unisex"]
  },
  {
    title: "Graphic Hoodie",
    name: "Oversized Print Hoodie",
    desc: "Comfortable oversized hoodie with unique graphic print for a stylish casual look.",
    img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 45.99,
      mrp: 59.99,
      off: 23
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Hoodies", "Casual", "Unisex"]
  },
  {
    title: "Laptop Backpack",
    name: "Water-Resistant Laptop Bag",
    desc: "Stylish backpack with padded laptop compartment and multiple organizational pockets.",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 49.99,
      mrp: 69.99,
      off: 29
    },
    sizes: ["One Size"],
    category: ["Bags", "Electronics", "Accessories"]
  },
  {
    title: "Polo Shirt",
    name: "Classic Fit Polo",
    desc: "Breathable polo shirt with moisture-wicking fabric for all-day comfort.",
    img: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 34.99,
      mrp: 49.99,
      off: 30
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Shirts", "Casual", "Men"]
  },
  {
    title: "Swim Trunks",
    name: "Quick-Dry Swim Shorts",
    desc: "Comfortable swim trunks with built-in mesh lining and quick-dry fabric.",
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 29.99,
      mrp: 39.99,
      off: 25
    },
    sizes: ["S", "M", "L", "XL"],
    category: ["Swimwear", "Men", "Summer"]
  },
  {
    title: "Baseball Cap",
    name: "Adjustable Logo Cap",
    desc: "Classic baseball cap with adjustable strap and embroidered logo.",
    img: "data:image/jpeg;base64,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",
    price: {
      org: 19.99,
      mrp: 24.99,
      off: 20
    },
    sizes: ["One Size"],
    category: ["Accessories", "Hats", "Unisex"]
  },
  {
    title: "Dress Shoes",
    name: "Oxford Leather Shoes",
    desc: "Premium leather oxford shoes with cushioned insoles for all-day comfort.",
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 99.99,
      mrp: 149.99,
      off: 33
    },
    sizes: ["7", "8", "9", "10", "11"],
    category: ["Shoes", "Formal", "Men"]
  },
  // ... (continuing with more products to reach 100)
  {
    title: "Smartphone Case",
    name: "Shockproof Phone Cover",
    desc: "Durable smartphone case with shock absorption technology and raised edges for screen protection.",
    img: "https://images.unsplash.com/photo-1575695342320-d2d2d2f9b73f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 14.99,
      mrp: 24.99,
      off: 40
    },
    sizes: ["One Size"],
    category: ["Electronics", "Accessories"]
  },
  {
    title: "Fitness Tracker",
    name: "Waterproof Activity Band",
    desc: "Track your steps, calories, and sleep with this comfortable waterproof fitness band.",
    img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 59.99,
      mrp: 79.99,
      off: 25
    },
    sizes: ["One Size"],
    category: ["Electronics", "Fitness", "Accessories"]
  },
  // ... (continue adding more products)
  {
    title: "Cotton Robe",
    name: "Plush Bathrobe",
    desc: "Luxurious cotton robe with belt closure for ultimate comfort after showers.",
    img: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 49.99,
      mrp: 69.99,
      off: 29
    },
    sizes: ["S/M", "L/XL"],
    category: ["Home", "Bath", "Unisex"]
  },
  {
    title: "Wireless Mouse",
    name: "Ergonomic Silent Mouse",
    desc: "Comfortable wireless mouse with silent clicks and ergonomic design for long work sessions.",
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: {
      org: 24.99,
      mrp: 34.99,
      off: 29
    },
    sizes: ["One Size"],
    category: ["Electronics", "Office"]
  },
  {
    title: "Bluetooth Speaker",
    name: "Portable Waterproof Speaker",
    desc: "Compact wireless speaker with 12-hour battery life and IPX7 waterproof rating for outdoor use.",
    img: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 59.99, mrp: 79.99, off: 25 },
    sizes: ["One Size"],
    category: ["Electronics", "Audio", "Outdoor"]
  },
  {
    title: "Wireless Charger",
    name: "Fast Qi Charging Pad",
    desc: "10W fast wireless charging pad compatible with all Qi-enabled smartphones.",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 24.99, mrp: 34.99, off: 29 },
    sizes: ["One Size"],
    category: ["Electronics", "Accessories"]
  },

  // Men's Fashion
  {
    title: "Cargo Shorts",
    name: "Utility Pocket Shorts",
    desc: "Durable cotton cargo shorts with multiple pockets for summer adventures.",
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 39.99, mrp: 49.99, off: 20 },
    sizes: ["30", "32", "34", "36", "38"],
    category: ["Shorts", "Men", "Summer"]
  },
  {
    title: "Dress Shirt",
    name: "Non-Iron Formal Shirt",
    desc: "Wrinkle-resistant dress shirt with spread collar for business occasions.",
    img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 49.99, mrp: 69.99, off: 29 },
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: ["Shirts", "Formal", "Men"]
  },

  // Women's Fashion
  {
    title: "Wrap Dress",
    name: "Flowy V-Neck Dress",
    desc: "Flattering wrap dress with adjustable tie waist and flowy silhouette.",
    img: "data:image/jpeg;base64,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",
    price: { org: 54.99, mrp: 74.99, off: 27 },
    sizes: ["XS", "S", "M", "L"],
    category: ["Dresses", "Women", "Casual"]
  },
  {
    title: "High-Waisted Leggings",
    name: "Buttery Soft Leggings",
    desc: "Ultra-soft leggings with high waistband and squat-proof fabric.",
    img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 34.99, mrp: 49.99, off: 30 },
    sizes: ["XS", "S", "M", "L", "XL"],
    category: ["Activewear", "Women", "Yoga"]
  },

  // Footwear
  {
    title: "Slip-On Sneakers",
    name: "Canvas Comfort Shoes",
    desc: "Casual slip-on sneakers with memory foam insoles for all-day comfort.",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 49.99, mrp: 69.99, off: 29 },
    sizes: ["6", "7", "8", "9", "10", "11"],
    category: ["Shoes", "Casual", "Unisex"]
  },
  {
    title: "Hiking Boots",
    name: "Waterproof Trail Boots",
    desc: "Durable hiking boots with ankle support and waterproof membrane.",
    img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 119.99, mrp: 159.99, off: 25 },
    sizes: ["7", "8", "9", "10", "11", "12"],
    category: ["Shoes", "Outdoor", "Hiking"]
  },

  // Accessories
  {
    title: "Leather Belt",
    name: "Reversible Dress Belt",
    desc: "Genuine leather belt with reversible black/brown design and brushed metal buckle.",
    img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 29.99, mrp: 39.99, off: 25 },
    sizes: ["30", "32", "34", "36", "38"],
    category: ["Accessories", "Men", "Belts"]
  },
  {
    title: "Silk Scarf",
    name: "Printed Fashion Scarf",
    desc: "Luxurious silk scarf with vibrant abstract print for elegant styling.",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 39.99, mrp: 59.99, off: 33 },
    sizes: ["One Size"],
    category: ["Accessories", "Women", "Luxury"]
  },

  // Home & Living
  {
    title: "Throw Blanket",
    name: "Faux Fur Cozy Blanket",
    desc: "Ultra-soft faux fur throw blanket perfect for couch snuggling.",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 44.99, mrp: 59.99, off: 25 },
    sizes: ["50x60", "60x80"],
    category: ["Home", "Decor", "Bedding"]
  },
  {
    title: "Ceramic Mug Set",
    name: "Stoneware Coffee Mugs",
    desc: "Set of 4 durable stoneware mugs with comfortable handles.",
    img: "https://images.unsplash.com/photo-1517705008128-361805f42e86?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 29.99, mrp: 39.99, off: 25 },
    sizes: ["Set of 4"],
    category: ["Home", "Kitchen", "Dining"]
  },

  // Kids & Babies
  {
    title: "Baby Bodysuits",
    name: "Organic Cotton Onesies",
    desc: "Pack of 5 soft organic cotton bodysuits with snap closures.",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 24.99, mrp: 34.99, off: 29 },
    sizes: ["0-3M", "3-6M", "6-12M"],
    category: ["Baby", "Clothing", "Organic"]
  },
  {
    title: "Kids Backpack",
    name: "Dinosaur Print School Bag",
    desc: "Fun children's backpack with padded straps and multiple compartments.",
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 29.99, mrp: 39.99, off: 25 },
    sizes: ["One Size"],
    category: ["Kids", "School", "Accessories"]
  },

  // Sports & Outdoors
  {
    title: "Yoga Mat",
    name: "Eco-Friendly Non-Slip Mat",
    desc: "Extra thick yoga mat with non-slip surface and carrying strap.",
    img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 34.99, mrp: 49.99, off: 30 },
    sizes: ["68x24"],
    category: ["Fitness", "Yoga", "Eco-Friendly"]
  },
  {
    title: "Camping Tent",
    name: "2-Person Dome Tent",
    desc: "Lightweight tent with rainfly and easy setup for weekend camping.",
    img: "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 89.99, mrp: 119.99, off: 25 },
    sizes: ["2-Person"],
    category: ["Outdoor", "Camping", "Sports"]
  },

  // ... continue with more products up to 70 ...

  // Beauty & Personal Care
  {
    title: "Electric Toothbrush",
    name: "Sonic Whitening Brush",
    desc: "Rechargeable electric toothbrush with 3 cleaning modes and timer.",
    img: "data:image/jpeg;base64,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",
    price: { org: 49.99, mrp: 69.99, off: 29 },
    sizes: ["One Size"],
    category: ["Beauty", "Oral Care", "Electronics"]
  },
  {
    title: "Hair Dryer",
    name: "Ionic Blow Dryer",
    desc: "Professional hair dryer with ionic technology to reduce frizz.",
    img: "https://images.unsplash.com/photo-1519735777090-ec97162dc266?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    price: { org: 59.99, mrp: 79.99, off: 25 },
    sizes: ["One Size"],
    category: ["Beauty", "Hair Care", "Electronics"]
  },
  // ... (continue until you reach 100 products)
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
    console.log(`Added ${products.length} products successfully`);

    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error seeding products:", error);
  }
};

seedProducts();