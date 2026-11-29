import mongoose,{Schema, Types} from "mongoose";
interface repoWorksapceI{
    // _id:Types.ObjectId,
    userId:string,
    repoSessions:Types.ObjectId[]
}


const repoWorksapceSchema=new mongoose.Schema<repoWorksapceI>({
    userId:{
        type:String,
        required:[true,"userId is required"]
    },
    repoSessions:[{
        type:Schema.Types.ObjectId,
        ref:"Reposession"
    }]
},{timestamps:true})
export const RepoWorkspace=mongoose.model("RepoWorkspace",repoWorksapceSchema)