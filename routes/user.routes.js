import { Router } from "express";

import { getcurrentuser } from "../controller/user.controller.js";
import { verifyjwt } from "../middleware/verifyjwt.middelware.js";

const routers=Router()
routers.route("/getuser").get( verifyjwt,getcurrentuser)



export default routers