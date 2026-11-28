import mongoose,{Document} from "mongoose";
export interface userI extends Document{
    fullName:string,
    email:string,
    password:string
}
const userSchema=new mongoose.Schema<userI>({
    fullName:{
        type:String,
        trim:true,
        required:true,
    },
    email:{
        type:String,
        trim:true,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    }

},{timestamps:true})

export const User=mongoose.model("User",userSchema)