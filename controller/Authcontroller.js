import User from "../model/Usermodel.js";
import apierror from "../utils/Apierror.js";
import validator from "validator";
import bcrypt from "bcrypt";
import apiresponse from "../utils/apiresponse.js"; // make sure the file name has `.js`
import { genToken, genTokenAdmin } from "../utils/gentoken.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw new apierror(400, "All fields are required");
    }

    const existuser = await User.findOne({ email });
    if (existuser) {
      throw new apierror(400, "User already exists");
    }

    if (!validator.isEmail(email)) {
      throw new apierror(400, "Enter a valid email");
    }

    if (password.length < 8) {
      throw new apierror(400, "Enter a stronger password (min 8 chars)");
    }

    const saltRounds = Number(process.env.SALT_NUMBER) || 10;
    const hashpassword = await bcrypt.hash(password, saltRounds);

    const createdUser = await User.create({
      name,
      email,
      password: hashpassword,
    });

    const user = await User.findById(createdUser._id).select("-password");

    const token = genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res
      .status(200)
      .json(new apiresponse(200, user, "User created successfully"));
  } catch (error) {
    console.error("Error in register route:", error);
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!validator.isEmail(email)) {
      throw new apierror(400, "Enter a valid email");
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new apierror(400, "User does not exist");
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      throw new apierror(400, "Email or password is incorrect");
    }

    user.password = undefined;

    const token = genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // change to true in production
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res
      .status(200)
      .json(new apiresponse(200, user, "User logged in successfully"));
  } catch (error) {
    return res
      .status(error.statusCode || 500)
      .json(new apiresponse(error.statusCode || 500, {}, error.message));
  }
};
export const logout=async(req,res)=>{
 try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false, // Set to true in production
      sameSite: "strict",
    });

    return res.status(200)
      .json(new apiresponse(200, {}, "User logged out successfully"));
  } catch (error) {
    console.log("error while logout user")
  }
}
export const googlelogin =async(req,res)=>{
  try {
    const {email,name}=req.body
     const user =await User.findOne({email})
     if(!user){
       await User.create({
        name,
        email,
      })
     }
  
     const userregister=await User.findOne({email})
         const token =  genToken(userregister._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res
      .status(200)
      .json(new apiresponse(200, userregister, "User created successfully"));
    
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    })
  }
}

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email)

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res
        .status(401)
        .json({message:"invalid email or password"});
    }

    const token = genTokenAdmin(email);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // true in production
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res
      .status(200)
      .json(new apiresponse(200, token, "Admin logged in successfully"));
  } catch (error) {
    console.error("Admin login error:", error.message);
   return res
  .status(500)
  .json(new apierror(500, "Server error in admin login"));

  }
};
