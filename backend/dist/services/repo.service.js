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
exports.indexingService = void 0;
const textsplitters_1 = require("@langchain/textsplitters");
const createIndex_utils_1 = require("../utils/createIndex.utils");
const gitClone_1 = require("../utils/gitClone");
const loadRepository_utils_1 = require("../utils/loadRepository.utils");
const google_genai_1 = require("@langchain/google-genai");
const AppError_1 = require("../utils/AppError");
const pinecone_1 = require("@pinecone-database/pinecone");
const pinecone_2 = require("@langchain/pinecone");
const repoSession_1 = require("../models/repoSession");
const repoWorkspace_1 = require("../models/repoWorkspace");
const indexingService = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const { repolink, userId } = data;
    const cryptoId = crypto.randomUUID();
    const folderName = "repo_" + cryptoId;
    //clone repo
    yield (0, gitClone_1.cloneRepository)(`git clone ${repolink} ./workspace/${folderName}`);
    //load codebase
    const documents = yield (0, loadRepository_utils_1.loadRepository)(`./workspace/${folderName}`);
    //create chunks
    const splitter = new textsplitters_1.RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200
    });
    const chunks = yield splitter.splitDocuments(documents);
    console.log("Chunks:", chunks);
    console.log("Chunks:", chunks.length);
    //create index
    const indexName = yield (0, createIndex_utils_1.createPineconIndex)(folderName);
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_API_KEY) {
        throw new AppError_1.AppError("Gemini API key is missing", 400);
    }
    //set up embedding model
    const embeddings = new google_genai_1.GoogleGenerativeAIEmbeddings({
        apiKey: GEMINI_API_KEY,
        model: 'gemini-embedding-2',
    });
    //Connect to your PINECONE Index
    const pinecone = new pinecone_1.Pinecone();
    const index = pinecone.Index(indexName);
    yield pinecone_2.PineconeStore.fromDocuments(chunks, embeddings, {
        pineconeIndex: index,
        maxConcurrency: 5
    });
    const isRepoWorkspaceExist = yield repoWorkspace_1.RepoWorkspace.findOne({ userId: userId });
    let repoWorkspaceId;
    if (isRepoWorkspaceExist) {
        repoWorkspaceId = isRepoWorkspaceExist._id;
    }
    if (!isRepoWorkspaceExist) {
        const newRepoWorkspace = yield repoWorkspace_1.RepoWorkspace.create({ userId: userId });
        repoWorkspaceId = newRepoWorkspace._id;
    }
    const newRepoSession = yield repoSession_1.RepoSession.create({
        userId: userId,
        repoWorkSpaceId: String(repoWorkspaceId),
        repoSessionName: folderName,
        _id: folderName
    });
    return newRepoSession;
});
exports.indexingService = indexingService;
