import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { error, log } from "node:console";
import crypto from "crypto";
import { cloneRepository } from "../utils/gitClone";
import { loadRepository } from "../utils/loadRepository.utils";
import { indexingService, queryService } from "../services/repo.service";
import { apiSuccessResponse } from "../types/auth.type";
import fs from "node:fs/promises";

export const indexingController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const cryptoId = crypto.randomUUID();
  const folderName = "repo-" + cryptoId;
  try {
    // console.log("Hi")
    const { repositoryLink, userId } = req.body;
    const repolink = repositoryLink.trim();

    if (!repolink || !userId) {
      throw new AppError("Please provide the repository link", 400);
    }

    if (!repolink.startsWith("https://github.com/")) {
      throw new Error("Repository link is invalid");
    }
    if (!repolink.endsWith(".git")) {
      throw new Error("Repository link is invalid");
    }

    const indexingServiceCall = await indexingService({
      repolink,
      userId,
      folderName,
    });

    await fs.rm(`./workspace/${folderName}`, {
      recursive: true,
      force: true,
    })
    // console.log("Hi")
    res.status(201).json({
      success: true,
      message: "Repo seassion created successfully",
      data: indexingServiceCall,
    } as apiSuccessResponse<typeof indexingServiceCall>);
  } catch (error) {
    await fs.rm(`./workspace/${folderName}`, {
      recursive: true,
      force: true,
    });

    console.log(error);
    next(error);
  }
};

export const queryController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    //fetch data
    const { userId, question, indexName } = req.body;
    if (!userId || !question || !indexName) {
      throw new AppError("Please give input", 400);
    }

    const queryServiceCall = await queryService({
      userId,
      question,
      indexName,
    });

    res.status(200).json({
      success: true,
      message: "Ok",
      data: queryServiceCall,
    } as apiSuccessResponse<typeof queryServiceCall>);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
