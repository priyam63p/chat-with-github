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
exports.signupController = void 0;
const AppError_1 = require("../utils/AppError");
const signupController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, fullName, password, confirmPassword } = req.body;
        if (!email || !fullName || !password || !confirmPassword) {
            throw new AppError_1.AppError("Please fill all the input fields", 400);
        }
        if (password !== confirmPassword) {
            throw new AppError_1.AppError("Password and confirmPassword not matched", 400);
        }
    }
    catch (error) {
    }
});
exports.signupController = signupController;
