import expres from "express";
import { getAllRepoMessageConroller, getAllRepoSessions, indexingController } from "../controllers/repo.controller";
import { queryController } from "../controllers/repo.controller";
import { isLogin } from "../middlewares/auth.middleware";
const router=expres.Router()

router.post("/indexing-phase",isLogin,indexingController)
router.post("/query-phase",isLogin,queryController)
router.get("/get-all-repo-seassions",isLogin,getAllRepoSessions)
router.get("/get-all-repo-messages",isLogin,getAllRepoMessageConroller)


export default router