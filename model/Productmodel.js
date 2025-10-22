import mongoose from "mongoose";

const productschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    image1: {
      type: String,
      required: true
    },
    price:{
     type: Number,
      required: true
    },
    image2: {
      type: String,
      required: true
    },
    image3: {
      type: String,
      required: true
    },
    image4: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    bestseller: {
      type: Boolean,
      required: true
    },
    cutprice:{
      type: String,
      required: true
      
    }
  },
  { timestamps: true }
);

const productmodel = mongoose.model("Product", productschema);

export default productmodel;
