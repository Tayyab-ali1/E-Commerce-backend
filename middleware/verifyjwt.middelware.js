import User from "../model/Usermodel.js";
import apierror from "../utils/Apierror.js";
import jwt from "jsonwebtoken";

export const verifyjwt = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    console.log("Token from cookie:", token);

    if (!token) {
      throw new apierror(401, "Token not provided");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded?._id).select("-password");

    if (!user) {
      throw new apierror(404, "User not found");
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Error verifying token:", error.message);
    return res.status(error.statusCode || 401).json({
      success: false,
      message: error.message || "Unauthorized",
    });
  }
};
