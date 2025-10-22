import { Router } from "express";
import { addproduct, deleteproduct, listproduct } from "../controller/productcontroller.js";
import upload from "../middleware/multer.js";
import adminjwtverify from "../middleware/adminauth.js";

const productroutes = Router();

productroutes
  .route("/add")
  .post(
    upload.fields([
      { name: "image1", maxCount: 1 },
      { name: "image2", maxCount: 1 },
      { name: "image3", maxCount: 1 },
      { name: "image4", maxCount: 1 },
    ]),
    addproduct
  );
  productroutes.route("/list").get(listproduct)
  productroutes.route("/deleteproduct").post(adminjwtverify,deleteproduct)

export default productroutes;

