import { trimMessages } from "@langchain/core/messages";
import { ServerTool } from "@langchain/core/tools";
import mongoose from "mongoose";


interface repoMessageI{
    _id: mongoose.Types.ObjectId,
    userQuestion:string,
    llmResponse:string,
    repoSessionId:string,
    userId:string
}


const repoMessageSchema=new mongoose.Schema<repoMessageI>({
    userQuestion:{
        type:String,
        required:true,
        trim:true,
    },

    llmResponse:{
        type:String,
        required:true,
        trim:true
    },
    repoSessionId:{
        type:String,
        required:true,
        trim:true

    },
    userId:{
        type:String,
        required:true,
   

    }

},{timestamps:true})

export const RepoMessage=mongoose.model("ReposMessage",repoMessageSchema)