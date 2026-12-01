import expres from "express";
import { getAllRepoMessageConroller, getAllRepoSessions, indexingController } from "../controllers/repo.controller";
import { queryController } from "../controllers/repo.controller";
const router=expres.Router()

router.post("/indexing-phase",indexingController)
router.post("/query-phase",queryController)
router.get("/get-all-repo-seassions",getAllRepoSessions)
router.get("/get-all-repo-messages",getAllRepoMessageConroller)


export default router