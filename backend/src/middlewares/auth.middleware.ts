import jwt from "jsonwebtoken";
import { Request,Response,NextFunction} from "express";

export const isLogin=async (req:Request,res:Response,next:NextFunction)=>{
    try{


        const token=req.headers.authorization
        if(!token ||!token.startsWith("Bearer")){
            return res.status(403).json({
                success:false,
                message:"Token is missing or malformed"
            })
        }

        const actualToken=token.split(" ")[1]
        if(!actualToken){
            return res.status(403).json({
                success:false,
                message:"Token is missing or malformed"
            })
        }
        const JWT_SECRATE=process.env.JWT_SECRATE
        if(!JWT_SECRATE){
            return res.status(403).json({
                success:false,
                message:"jwt secrect is missing"
            })
        }
        const decoded=jwt.verify(actualToken,JWT_SECRATE)
        req.user=decoded
        next()

    }catch(error){
        console.log(error)
        return res.status(403).json({
        success:false,
        message:"Token is invalid or expired"
        })


    }

}