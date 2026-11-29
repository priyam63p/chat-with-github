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
exports.loginController = exports.signupController = void 0;
const AppError_1 = require("../utils/AppError");
const auth_service_1 = require("../services/auth.service");
const signupController = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, fullName, password, confirmPassword } = req.body;
        if (!email || !fullName || !password || !confirmPassword) {
            throw new AppError_1.AppError("Please fill all the input fields", 400);
        }
        if (password !== confirmPassword) {
            throw new AppError_1.AppError("Password and confirmPassword not matched", 400);
        }
        const signupServiceCall = yield (0, auth_service_1.signupService)({ email, fullName, password });
        res.status(201).json({
            success: true,
            message: "Signup successfully",
            data: signupServiceCall,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
});
exports.signupController = signupController;
const loginController = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new AppError_1.AppError("Please fill all the input fields", 400);
        }
        const loginServiceCall = yield (0, auth_service_1.loginService)({ email: email, password: password });
        return res.status(200).json({
            success: true,
            message: "Login successfully",
            data: loginServiceCall
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
});
exports.loginController = loginController;
