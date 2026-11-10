import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import Product from "../models/Product.js";
import mongoose from "mongoose";
//  Add Product /api/product/add
export const addProduct = async (req, res) => {
  const images = req.files || [];

  try {
    const productData = JSON.parse(req.body.productData);
    const { name, description, category, price, offerPrice } = productData;

    if (images.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "At least one image is required" });
    }
    // upload image to cloudinary
    const imagesUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      }),
    );

    await Product.create({
      name,
      description,
      category,
      price,
      offerPrice,
      images: imagesUrl,
    });

    res.status(201).json({ success: true, message: "Product Added" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  } finally {
    images.forEach((file) => fs.unlink(file.path, () => {}));
  }
};
//   ProductList  /api/product/list

export const productList = async (req, res) => {
  try {
    const products = await Product.find().lean();
    res.json({ success: true, products });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
//   get single product  /api/product/id
export const productById = async (req, res) => {
  try {
    const { id } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product id" });
    }

    const product = await Product.findById(id).lean();

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, product });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
//   change product in stoke /api/product/stock
export const changeStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;
    // 1) تحقق من الـ id
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: `Invalid product id ${id}` });
    }

    // 2) تحقق إن inStock قيمة boolean
    if (typeof inStock !== "boolean") {
      return res
        .status(400)
        .json({ success: false, message: "inStock must be true or false" });
    }
    const product = await Product.findByIdAndUpdate(
      id,
      { inStock },
      { returnDocument: "after" },
    );
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    res.json({ success: true, message: "stock updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
