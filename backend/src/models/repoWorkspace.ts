import mongoose,{Schema, Types} from "mongoose";
interface repoWorksapce{
    userId:string,
    repoSessions:Types.ObjectId[]
}


const repoWorksapceSchema=new mongoose.Schema<repoWorksapce>({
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