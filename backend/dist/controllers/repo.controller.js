"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllRepoMessageConroller = exports.getAllRepoSessions = exports.queryController = exports.indexingController = void 0;
const AppError_1 = require("../utils/AppError");
const crypto_1 = __importDefault(require("crypto"));
const repo_service_1 = require("../services/repo.service");
const promises_1 = __importDefault(require("node:fs/promises"));
const indexingController = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const cryptoId = crypto_1.default.randomUUID();
    const folderName = "repo-" + cryptoId;
    try {
        // console.log("Hi")
        const { repositoryLink } = req.body;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.userId;
        const repolink = repositoryLink.trim();
        if (!repolink || !userId) {
            throw new AppError_1.AppError("Please provide the repository link", 400);
        }
        if (!repolink.startsWith("https://github.com/")) {
            throw new Error("Repository link is invalid");
        }
        if (!repolink.endsWith(".git")) {
            throw new Error("Repository link is invalid");
        }
        const indexingServiceCall = yield (0, repo_service_1.indexingService)({
            repolink,
            userId,
            folderName,
        });
        yield promises_1.default.rm(`./workspace/${folderName}`, {
            recursive: true,
            force: true,
        });
        // console.log("Hi")
        res.status(201).json({
            success: true,
            message: "Repo seassion created successfully",
            data: indexingServiceCall,
        });
    }
    catch (error) {
        yield promises_1.default.rm(`./workspace/${folderName}`, {
            recursive: true,
            force: true,
        });
        console.log(error);
        next(error);
    }
});
exports.indexingController = indexingController;
const queryController = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //fetch data
        const { userId, question, indexName, repoSessionId } = req.body;
        if (!userId || !question || !indexName || !repoSessionId) {
            throw new AppError_1.AppError("Please give input", 400);
        }
        const queryServiceCall = yield (0, repo_service_1.queryService)({
            userId,
            question,
            indexName,
            repoSessionId,
        });
        res.status(200).json({
            success: true,
            message: "Ok",
            data: queryServiceCall,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
});
exports.queryController = queryController;
const getAllRepoSessions = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        //fetch_data
        const { userId } = req.body;
        //validation
        if (!userId) {
            throw new AppError_1.AppError("Something went wrong", 400);
        }
        const getAllRepoSessionsServiceCall = yield (0, repo_service_1.getAllRepoSessionsService)({
            userId: userId,
        });
        res.status(200).json({
            success: true,
            message: "Al repo seassion fetch successsfullyl",
            data: getAllRepoSessionsServiceCall,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
});
exports.getAllRepoSessions = getAllRepoSessions;
const getAllRepoMessageConroller = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { repoSessionId } = req.body;
        if (!repoSessionId) {
            throw new AppError_1.AppError("Something went wrong", 400);
        }
        const getAllRepoMessageServiceCall = yield (0, repo_service_1.getAllRepoMessageService)({
            repoSessionId: repoSessionId,
        });
        res.status(200).json({
            success: true,
            message: "Successfully frtched all repo messages",
            data: getAllRepoMessageServiceCall,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
});
exports.getAllRepoMessageConroller = getAllRepoMessageConroller;
