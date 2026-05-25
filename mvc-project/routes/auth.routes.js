import express from "express";
const router = express.Router();
import {registerController,loginController,verifyController,logoutController} from "../controllers/auth.controllers.js"
import  roleCheck from "../middleware/role.middleware.js"
import auth from "../middleware/auth.middleware.js";


router.post("/Register",roleCheck(["Admin"]), registerController );

router.post("/login",loginController );

router.post("/verify-otp",verifyController );

router.post("/logout",auth,logoutController );

export default router;
