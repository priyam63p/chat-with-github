import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { createPineconIndex } from "../utils/createIndex.utils";
import { cloneRepository } from "../utils/gitClone";
import { loadRepository } from "../utils/loadRepository.utils";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { ApiError } from "@google/genai";
import { AppError } from "../utils/AppError";
import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";
import { RepoSession } from "../models/repoSession";
import { RepoWorkspace } from "../models/repoWorkspace";

interface indexingServiceI {
  repolink: string;
  userId: string;
}

export const indexingService = async (data: indexingServiceI) => {
  const { repolink, userId } = data;
  const cryptoId = crypto.randomUUID();
  const folderName = "repo-" + cryptoId;
  //clone repo
  await cloneRepository(`git clone ${repolink} ./workspace/${folderName}`);
  //load codebase
  const documents = await loadRepository(`./workspace/${folderName}`);
  //create chunks
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  //   const chunks = await splitter.splitDocuments(documents);
  // console.log("Chunks:",chunks)
  //    console.log("Chunks:",chunks.length)

  //   if (!chunks || chunks.length === 0) {
  //     throw new Error("No code chunks generated from repository to index.");
  //   }

  const rawChunks = await splitter.splitDocuments(documents);

  const chunks = rawChunks.filter(
    (doc) =>
      typeof doc.pageContent === "string" && doc.pageContent.trim().length > 0
  );

  console.log(
    "Raw chunks:",
    rawChunks.length,
    "| Valid chunks:",
    chunks.length
  );

  if (chunks.length === 0) {
    throw new AppError(
      "No non-empty code chunks found to index in repository.",
      400
    );
  }
  //create index
  const indexName = await createPineconIndex(folderName);

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  if (!GEMINI_API_KEY) {
    throw new AppError("Gemini API key is missing", 400);
  }
  //set up embedding model
  const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: GEMINI_API_KEY,
    model: "gemini-embedding-001",
  });

  const sampleVectors = await embeddings.embedDocuments(
    chunks.map((c) => c.pageContent)
  );
  console.log(
    "Vectors count:",
    sampleVectors.length,
    "First dim:",
    sampleVectors[0]?.length
  );
  //Connect to your PINECONE Index

  const pinecone = new Pinecone();
  const index = pinecone.Index(indexName);

  await PineconeStore.fromDocuments(chunks, embeddings, {
    pineconeIndex: index,
    maxConcurrency: 5,
  });

  let indexDescription = await pinecone.describeIndex(indexName);
    while (!indexDescription.status?.ready) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  indexDescription = await pinecone.describeIndex(indexName);
}

  const isRepoWorkspaceExist = await RepoWorkspace.findOne({ userId: userId });
  let repoWorkspaceId;
  if (isRepoWorkspaceExist) {
    repoWorkspaceId = isRepoWorkspaceExist._id;
  }

  if (!isRepoWorkspaceExist) {
    const newRepoWorkspace = await RepoWorkspace.create({ userId: userId });
    repoWorkspaceId = newRepoWorkspace._id;
  }
  const newRepoSession = await RepoSession.create({
    userId: userId,
    repoWorkSpaceId: String(repoWorkspaceId),
    repoSessionName: folderName,
    _id: folderName,
  });
  return newRepoSession;
};
