import { Router } from "express";
import { googlelogin, login, logout, register } from "../controller/Authcontroller.js";
import { verifyjwt } from "../middleware/verifyjwt.middelware.js";


const router=Router()


router.route("/register").post(register)
router.route("/login").post(login)
router.route("/logout").get(verifyjwt,logout)
router.route("/googlelogin").post(googlelogin)



export default router
