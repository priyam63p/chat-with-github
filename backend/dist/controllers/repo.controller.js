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
Object.defineProperty(exports, "__esModule", { value: true });
exports.indexingController = void 0;
const AppError_1 = require("../utils/AppError");
const repo_service_1 = require("../services/repo.service");
const indexingController = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // console.log("Hi")
        const { repositoryLink, userId } = req.body;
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
        const indexingServiceCall = yield (0, repo_service_1.indexingService)({ repolink, userId });
        // console.log("Hi")
    }
    catch (error) {
        console.log(error);
        next(error);
    }
});
exports.indexingController = indexingController;
