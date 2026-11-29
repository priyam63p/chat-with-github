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
exports.cloneRepository = void 0;
const child_process_1 = require("child_process");
const util_1 = require("util");
const AppError_1 = require("./AppError");
const asyncExecute = (0, util_1.promisify)(child_process_1.exec);
const cloneRepository = (command) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { stdout, stderr } = yield asyncExecute(command);
        // if(stderr){
        //     throw new AppError("Something went error",400)
        // }
        // return `Repository cloned successfully ${stdout}`
    }
    catch (error) {
        throw new AppError_1.AppError("Something went wrong", 400);
    }
});
exports.cloneRepository = cloneRepository;
