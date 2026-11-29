import { Request,Response } from "express"
import { AppError } from "../utils/AppError"
import { error } from "node:console"
import crypto from "crypto"
import { cloneRepository } from "../utils/gitClone"
export const indexingController=async(req:Request,res:Response)=>{
    try{
        const {repositoryLink,userId}=req.body


        if(!repositoryLink||!userId){
            throw new AppError("Please provide the repository link",400)
        }

        if(!repositoryLink.startWith("https://github.com/")){
            throw new Error("Repository link is invalid")
        }
        if(!repositoryLink.endWith(".git")){
            throw new Error("Repository link is invalid")
        }

        const cryptoId=crypto.randomUUID()
        const folderName="repo_"+cryptoId


        await cloneRepository(`git clone${repositoryLink}`)

    }catch(error){

    }

}