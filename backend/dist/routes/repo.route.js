"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const repo_controller_1 = require("../controllers/repo.controller");
const repo_controller_2 = require("../controllers/repo.controller");
const router = express_1.default.Router();
router.post("/indexing-phase", repo_controller_1.indexingController);
router.post("/query-phase", repo_controller_2.queryController);
exports.default = router;
