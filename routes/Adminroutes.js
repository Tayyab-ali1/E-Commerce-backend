import { Router } from "express";
import { adminLogin } from "../controller/Authcontroller.js";
import adminjwtverify from "../middleware/adminauth.js";
import { getadmindetail, logout } from "../controller/admincontroller.js";


const adminroutes=Router()

adminroutes.route("/login").post(adminLogin)
adminroutes.route("/getadmindetail").get(adminjwtverify,getadmindetail)
adminroutes.route("/logout").post(adminjwtverify,logout)


export default adminroutes