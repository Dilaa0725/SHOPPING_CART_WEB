import { v2 as cloudinary } from "cloudinary";
import Product from "../models/Product.js";

// Add Product
export const addProduct = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required parameter - images" });
    }

    let productData = JSON.parse(req.body.productData);

    // category should be a string, do not convert to array
    if (typeof productData.category !== "string") {
      return res
        .status(400)
        .json({ success: false, message: "Category must be a string" });
    }

    // Upload each file to Cloudinary
    const uploadedImages = await Promise.all(
      req.files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { resource_type: "image" },
              (error, result) => {
                if (error) return reject(error);
                resolve(result.secure_url);
              }
            );
            stream.end(file.buffer);
          })
      )
    );

    productData.image = uploadedImages;

    const newProduct = await Product.create(productData);

    res.json({ success: true, message: "Product added successfully", product: newProduct });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

// Get Product List
export const productList = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get Product by ID
export const productById = async (req, res) => {
  try {
    const { id } = req.query;
    const product = await Product.findById(id);
    res.json({ success: true, product });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Change Product inStock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    await Product.findByIdAndUpdate(id, { inStock });
    res.json({ success: true, message: "Product stock status updated successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
