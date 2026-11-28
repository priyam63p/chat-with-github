import expres from "express";
import { loginController, signupController } from "../controllers/auth.controller";
const router=expres.Router()

router.post("/signup",signupController)
router.post("/login",loginController)
export default router