import mongoose,{Schema, Types} from "mongoose";
interface repoSessionI{
    userId:string,
    repoMessages:Types.ObjectId[],
    repoWorkSpaceId:string,
    repoSessionName:string,
    // _id:String
    indexName:string
}


const repoSessionSchema=new mongoose.Schema<repoSessionI>({
    userId:{
        type:String,
        required:[true,"userId is required"]
    },
    repoMessages:[{
        type:Schema.Types.ObjectId,
        ref:"ReposMessage"
    }],
    repoWorkSpaceId:{
        type:String,
    },
    repoSessionName:{
        type:String,
        required:true
    },
    indexName:{
        type:String,
        required:true
    }
},{timestamps:true})
export const RepoSession=mongoose.model("RepoSession",repoSessionSchema)