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
exports.loginService = exports.signupService = void 0;
const user_model_1 = require("../models/user.model");
const AppError_1 = require("../utils/AppError");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const signupService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password, fullName } = data;
    const isUserExist = yield user_model_1.User.findOne({ email: email });
    if (isUserExist) {
        throw new AppError_1.AppError("Email already register", 400);
    }
    const hashPassword = yield bcrypt_1.default.hash(password, 10);
    const newUser = yield user_model_1.User.create({
        fullName: fullName,
        email: email,
        password: hashPassword
    });
    newUser.password = undefined;
    return newUser;
});
exports.signupService = signupService;
const loginService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, password } = data;
    const isUserExist = yield user_model_1.User.findOne({ email: email });
    if (!isUserExist) {
        throw new AppError_1.AppError("Email is not registered", 400);
    }
    const isPasswordMatched = yield bcrypt_1.default.compare(password, isUserExist.password);
    if (isPasswordMatched) {
        const payload = {
            userId: isUserExist._id,
            userEmail: isUserExist.email,
        };
        const JWT_SECRATE = process.env.JWT_SECRATE;
        if (!JWT_SECRATE) {
            throw new AppError_1.AppError("Something went wrong", 400);
        }
        const token = jsonwebtoken_1.default.sign(payload, JWT_SECRATE, {
            expiresIn: "1y"
        });
        const userDetails = Object.create(isUserExist);
        // userDetails.token=token;
        userDetails.password = undefined;
        return { userDetails, token };
    }
    else {
        throw new AppError_1.AppError("Password not matched", 400);
    }
});
exports.loginService = loginService;
