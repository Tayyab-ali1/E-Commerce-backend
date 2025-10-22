import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

// ✅ Load env variables first
dotenv.config({ path: "./.env" });

import connectDB from "./config/connectdb.js";

// ✅ Connect to database
connectDB();

const app = express();
const port = process.env.PORT || 8000;

// ✅ CORS (allow localhost + another laptop in same Wi-Fi)
app.use(cors({
  origin: [
    "http://localhost:5173", 
    "http://localhost:5174",
    "http://192.168.100.13:5173"   // 👈 frontend running on Laptop A
  ],
  credentials: true
}));

// ✅ Other middlewares
app.use(cookieParser());
app.use(express.json());

// ✅ Routes
import router from "./routes/authroutes.js";
app.use("/api/auth", router);

import routers from "./routes/user.routes.js";
app.use("/api/user", routers);

import adminroutes from "./routes/Adminroutes.js";
app.use("/api/admin", adminroutes);

import productroutes from "./routes/Productroutes.js";
app.use("/api/product", productroutes);

// ✅ Server listener (bind to 0.0.0.0 so other devices can access)
app.listen(port, "0.0.0.0", () => {
  console.log(`✅ App listening on http://0.0.0.0:${port}`);
  console.log(`🌐 Accessible via http://192.168.100.13:${port}`);
});
