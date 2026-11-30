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
exports.createPineconIndex = createPineconIndex;
const pinecone_1 = require("@pinecone-database/pinecone");
const AppError_1 = require("./AppError");
const promises_1 = __importDefault(require("node:fs/promises"));
const PINECONE_API_KEY = process.env.PINECONE_API_KEY;
if (!PINECONE_API_KEY) {
    throw new AppError_1.AppError("Pinecone API key is missing", 400);
}
const pc = new pinecone_1.Pinecone({
    apiKey: PINECONE_API_KEY
});
function createPineconIndex(indexName, directory) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        try {
            const pineconeIndexName = indexName
                .toLowerCase()
                .replace(/[^a-z0-9-]+/g, "-")
                .replace(/^-+|-+$/g, "")
                .slice(0, 45);
            if (!pineconeIndexName) {
                throw new AppError_1.AppError("Invalid Pinecone index name", 400);
            }
            const existingIndexes = yield pc.listIndexes();
            const alreadyExists = (_a = existingIndexes.indexes) === null || _a === void 0 ? void 0 : _a.some((idx) => idx.name === pineconeIndexName);
            if (alreadyExists) {
                throw new AppError_1.AppError(`Index "${pineconeIndexName}" already exists`, 400);
            }
            yield pc.createIndex({
                name: indexName,
                dimension: 3072,
                metric: 'cosine',
                spec: {
                    serverless: {
                        cloud: 'aws',
                        region: 'us-east-1'
                    },
                },
                waitUntilReady: true
            });
            return pineconeIndexName;
        }
        catch (error) {
            yield promises_1.default.rm(directory, {
                recursive: true,
                force: true
            });
            console.log("Error occur during creating index:->", error);
            throw new AppError_1.AppError(`Error occur during creating index:->`, 400);
        }
    });
}
