import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { error, log } from "node:console";
import crypto from "crypto";
import { cloneRepository } from "../utils/gitClone";
import { loadRepository } from "../utils/loadRepository.utils";
import { indexingService } from "../services/repo.service";
import { apiSuccessResponse } from "../types/auth.type";
export const indexingController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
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

    const indexingServiceCall=await indexingService({repolink,userId})
    // console.log("Hi")
    res.status(201).json({
      success:true,
      message:"Repo seassion created successfully",
      data:indexingServiceCall
    }as apiSuccessResponse<typeof indexingServiceCall>)
  } catch (error) {
    console.log(error);
    next(error);
  }
};
