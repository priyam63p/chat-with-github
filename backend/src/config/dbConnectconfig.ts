import mongoose from "mongoose";
export const dbConnect=async ()=>{
    try{
        const MONGODB_URI=process.env.MONGODB_URI
        if(!MONGODB_URI){
            console.log("MONGODB_URI not found")
            process.exit(1)
        }
        await mongoose.connect(MONGODB_URI)
        console.log("DB connected successfully")
    }catch(error){
        console.log("DB connection failed",error)
    }
}