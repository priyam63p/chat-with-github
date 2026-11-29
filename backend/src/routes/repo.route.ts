import expres from "express";
import { indexingController } from "../controllers/repo.controller";
const router=expres.Router()

router.post("/indexing-phase",indexingController)
export default router