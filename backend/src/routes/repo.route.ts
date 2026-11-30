import expres from "express";
import { indexingController } from "../controllers/repo.controller";
import { queryController } from "../controllers/repo.controller";
const router=expres.Router()

router.post("/indexing-phase",indexingController)
router.post("/query-phase",queryController)
export default router