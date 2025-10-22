import productmodel from "../model/Productmodel.js";
import uploadoncloudinary from "../utils/cloudinary.js";

// Add Product
export const addproduct = async (req, res) => {
  try {
    const { price, description, bestseller, category, name, cutprice } = req.body;

    // Validate required fields
    if (!price || !description || !category || !name || !cutprice) {
      return res.status(400).json({ error: "All text fields are required" });
    }

    // Validate 4 images
    if (
      !req.files?.image1 ||
      !req.files?.image2 ||
      !req.files?.image3 ||
      !req.files?.image4
    ) {
      return res.status(400).json({ error: "All 4 images are required" });
    }

    // Upload images to Cloudinary (save only URLs)
    const image1 = (await uploadoncloudinary(req.files.image1[0].path))?.secure_url;
    const image2 = (await uploadoncloudinary(req.files.image2[0].path))?.secure_url;
    const image3 = (await uploadoncloudinary(req.files.image3[0].path))?.secure_url;
    const image4 = (await uploadoncloudinary(req.files.image4[0].path))?.secure_url;

    if (!image1 || !image2 || !image3 || !image4) {
      return res.status(500).json({ error: "Image upload failed" });
    }

    // Prepare product data
    const productData = {
      price: Number(price),
      cutprice: Number(cutprice),
      description,
      bestseller: bestseller === "true" || bestseller === true, // always boolean
      category,
      name,
      image1,
      image2,
      image3,
      image4,
      date: new Date()  
    };

    // Save in DB
    const result = await productmodel.create(productData);

    res.status(200).json({
      data: result,
      message: "✅ Product added successfully",
    });
  } catch (error) {
    console.error("❌ Error adding product:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// List Products
export const listproduct = async (req, res) => {
  try {
    const product = await productmodel.find({});
    res.status(200).json({
      message: "✅ Product list successfully fetched",
      data: product,
    });
  } catch (error) {
    res.status(500).json({ message: "❌ Error fetching product list" });
  }
};

// Delete Product
export const deleteproduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productmodel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "❌ Product not found" });
    }

    res.status(200).json({
      message: "✅ Product deleted successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Error occurred while deleting product",
    });
  }
};
