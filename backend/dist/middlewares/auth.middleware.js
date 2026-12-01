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
exports.isLogin = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const isLogin = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const token = req.headers.authorization;
        if (!token || !token.startsWith("Bearer")) {
            return res.status(403).json({
                success: false,
                message: "Token is missing or malformed"
            });
        }
        const actualToken = token.split(" ")[1];
        if (!actualToken) {
            return res.status(403).json({
                success: false,
                message: "Token is missing or malformed"
            });
        }
        const JWT_SECRATE = process.env.JWT_SECRATE;
        if (!JWT_SECRATE) {
            return res.status(403).json({
                success: false,
                message: "jwt secrect is missing"
            });
        }
        const decoded = jsonwebtoken_1.default.verify(actualToken, JWT_SECRATE);
        req.user = decoded;
        next();
    }
    catch (error) {
        console.log(error);
        return res.status(403).json({
            success: false,
            message: "Token is invalid or expired"
        });
    }
});
exports.isLogin = isLogin;
