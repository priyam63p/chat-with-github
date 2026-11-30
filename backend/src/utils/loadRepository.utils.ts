import { stat } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { Document } from "@langchain/core/documents";
import { AppError } from "./AppError";

export const loadRepository = async (directory: string):Promise<Document[]> => {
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
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });
  for (const entrie of entries) {
    const fullPath = path.join(directory, entrie.name).split(path.sep).join("/");

    if (entrie.isDirectory()) {
        if(ignoreDirectories.includes(entrie.name)) continue
        const nestedDocs=await loadRepository(fullPath)
        documents.push(...nestedDocs)
    }
    if (entrie.isFile()) {
      const extension = path.extname(entrie.name).toLocaleLowerCase();
      if (!supportedExtensions.includes(extension)) continue;
      try {
        const stats = await fs.stat(fullPath);
        if (stats.size > 1024 * 11024) continue;

        const content = await fs.readFile(fullPath, "utf-8");

        if (!content.trim()) continue;
         const fullPathh= path.join(directory, entrie.name).split(path.sep).join("/");

        const metaData = {
          fileName: entrie.name,
          filePath: fullPathh,
          extension: extension,
          size: stats.size,
          totalLines: content.split("\n").length,
          createdAt: stats.birthtime.toISOString(),
          updatedAt: stats.mtime.toISOString(),
        };
        documents.push(
          new Document({
            pageContent: content,
            metadata: metaData,
          })
        );
        
      } catch (error) {
          await fs.rm(directory,{
            recursive:true,
            force:true
          })
        throw new AppError(`Error reading ${fullPath}:->${error}`,400)
      }
    }
  }
  //   console.log(entries)
  return documents
};
