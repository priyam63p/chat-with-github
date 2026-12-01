import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { error, log } from "node:console";
import crypto from "crypto";
import { cloneRepository } from "../utils/gitClone";
import { loadRepository } from "../utils/loadRepository.utils";
import {
  getAllRepoMessageService,
  getAllRepoSessionsService,
  indexingService,
  queryService,
} from "../services/repo.service";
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
    const { repositoryLink} = req.body;
     const userId=req.user?.userId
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
    });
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
    const { question, indexName, repoSessionId } = req.body;
    const userId = req.user?.userId;
    if (!userId || !question || !indexName || !repoSessionId) {
      throw new AppError("Please give input", 400);
    }

    const queryServiceCall = await queryService({
      userId,
      question,
      indexName,
      repoSessionId,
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

export const getAllRepoSessions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    //fetch_data
    const userId = req.user?.userId;
    //validation
    if (!userId) {
      throw new AppError("Something went wrong", 400);
    }

    const getAllRepoSessionsServiceCall = await getAllRepoSessionsService({
      userId: userId,
    });
    res.status(200).json({
      success: true,
      message: "Al repo seassion fetch successsfullyl",
      data: getAllRepoSessionsServiceCall,
    } as apiSuccessResponse<typeof getAllRepoSessionsServiceCall>);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

export const getAllRepoMessageConroller = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { repoSessionId } = req.body;

    if (!repoSessionId) {
      throw new AppError("Something went wrong", 400);
    }

    const getAllRepoMessageServiceCall = await getAllRepoMessageService({
      repoSessionId: repoSessionId,
    });

    res.status(200).json({
      success: true,
      message: "Successfully frtched all repo messages",
      data: getAllRepoMessageServiceCall,
    } as apiSuccessResponse<typeof getAllRepoMessageServiceCall>);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
