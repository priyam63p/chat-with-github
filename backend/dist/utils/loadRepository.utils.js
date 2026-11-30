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
exports.loadRepository = void 0;
const promises_1 = __importDefault(require("node:fs/promises"));
const node_path_1 = __importDefault(require("node:path"));
const documents_1 = require("@langchain/core/documents");
const AppError_1 = require("./AppError");
const loadRepository = (directory) => __awaiter(void 0, void 0, void 0, function* () {
    const documents = [];
    const ignoreDirectories = ["node_modules", ".git", "dist", "build", ".next"];
    const supportedExtensions = [
        ".py",
        ".pyi",
        ".ipynb",
        ".js",
        ".jsx",
        ".ts",
        ".tsx",
        ".mjs",
        ".cjs",
        ".java",
        ".kt",
        ".scala",
        ".c",
        ".h",
        ".cpp",
        ".hpp",
        ".cc",
        ".cs",
        ".go",
        ".rs",
        ".rb",
        ".php",
        ".swift",
        ".sh",
        ".bash",
        ".sql",
        ".md",
        ".mdx",
        ".rst",
        ".txt",
        ".adoc",
        ".json",
        ".yaml",
        ".yml",
        ".toml",
        ".ini",
        ".cfg",
        ".html",
        ".css",
        ".scss",
        ".vue",
        ".svelte",
        "Dockerfile",
        "Makefile",
        "README",
        "LICENSE",
        "Jenkinsfile",
    ];
    const entries = yield promises_1.default.readdir(directory, {
        withFileTypes: true,
    });
    for (const entrie of entries) {
        const fullPath = node_path_1.default.join(directory, entrie.name).split(node_path_1.default.sep).join("/");
        if (entrie.isDirectory()) {
            if (ignoreDirectories.includes(entrie.name))
                continue;
            const nestedDocs = yield (0, exports.loadRepository)(fullPath);
            documents.push(...nestedDocs);
        }
        if (entrie.isFile()) {
            const extension = node_path_1.default.extname(entrie.name).toLocaleLowerCase();
            if (!supportedExtensions.includes(extension))
                continue;
            try {
                const stats = yield promises_1.default.stat(fullPath);
                if (stats.size > 1024 * 11024)
                    continue;
                const content = yield promises_1.default.readFile(fullPath, "utf-8");
                if (!content.trim())
                    continue;
                const fullPathh = node_path_1.default.join(directory, entrie.name).split(node_path_1.default.sep).join("/");
                const metaData = {
                    fileName: entrie.name,
                    filePath: fullPathh,
                    extension: extension,
                    size: stats.size,
                    totalLines: content.split("\n").length,
                    createdAt: stats.birthtime.toISOString(),
                    updatedAt: stats.mtime.toISOString(),
                };
                documents.push(new documents_1.Document({
                    pageContent: content,
                    metadata: metaData,
                }));
            }
            catch (error) {
                yield promises_1.default.rm(directory, {
                    recursive: true,
                    force: true
                });
                throw new AppError_1.AppError(`Error reading ${fullPath}:->${error}`, 400);
            }
        }
    }
    //   console.log(entries)
    return documents;
});
exports.loadRepository = loadRepository;
