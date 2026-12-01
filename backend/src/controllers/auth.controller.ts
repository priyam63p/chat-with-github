import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { loginService, signupService } from "../services/auth.service";
import { apiSuccessResponse } from "../types/auth.type";

export const signupController = async (req: Request, res: Response,next:NextFunction) => {
    try {
        const { email, fullName, password, confirmPassword } = req.body;

        if (!email || !fullName || !password || !confirmPassword) {
           throw new AppError("Please fill all the input fields",400)
        }
          if(password!==confirmPassword){
            throw new AppError("Password and confirmPassword not matched",400)
        }
        if(password.length<8){
            throw new AppError("Password and confirmPassword not matched",400)
        }
        const signupServiceCall=await signupService({email,fullName,password})
        res.status(201).json({
            success:true,
            message:"Signup successfully",
            data:signupServiceCall,
        }as apiSuccessResponse<typeof signupServiceCall>)
    }
  
    catch(error:any){
        console.log(error)
        next(error);
    }

}


export const loginController=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const{email,password}=req.body;
        if(!email||!password){
            throw new AppError("Please fill all the input fields",400)
        }
        const loginServiceCall=await loginService({email:email,password:password})
        return res.status(200).json({
            success:true,
            message:"Login successfully",
            data:loginServiceCall
        }as apiSuccessResponse<typeof loginServiceCall>)

    }catch(error){
        console.log(error)
        next(error)
    }
}