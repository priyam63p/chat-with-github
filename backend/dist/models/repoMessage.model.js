"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RepoMessage = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const repoMessageSchema = new mongoose_1.default.Schema({
    userQuestion: {
        type: String,
        required: true,
        trim: true,
    },
    llmResponse: {
        type: String,
        required: true,
        trim: true
    },
    repoSessionId: {
        type: String,
        required: true,
        trim: true
    },
    userId: {
        type: String,
        required: true,
    }
}, { timestamps: true });
exports.RepoMessage = mongoose_1.default.model("ReposMessage", repoMessageSchema);
