import { User} from "../models/user.model";
import { AppError } from "../utils/AppError";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const signupService=async (data:{email:string,password:string,fullName:string})=>{
    const{email,password,fullName}=data
    const isUserExist=await User.findOne({email:email})
    if(isUserExist){
        throw new AppError("Email already register",400)
    }
    const hashPassword=await bcrypt.hash(password,10)
    const newUser=await User.create({
        fullName:fullName,
        email:email,
        password:hashPassword
    })

    newUser.password=undefined!
    return newUser
}


export const loginService=async (data:{email:string,password:string})=>{
    const {email,password}=data;
    const isUserExist=await User.findOne({email:email})

    if(!isUserExist){
        throw new AppError("Email is not registered",400)
    }
    const isPasswordMatched=await bcrypt.compare(password,isUserExist.password)

    if (isPasswordMatched){
        const payload={
            userId:isUserExist._id,
            userEmail:isUserExist.email,
        }
        const JWT_SECRATE=process.env.JWT_SECRATE
        if(!JWT_SECRATE){
            throw new AppError("Something went wrong",400)
        }
        const token=jwt.sign(payload,JWT_SECRATE,{
            expiresIn:"1y"
        })
        const userDetails=Object.create(isUserExist)
        // userDetails.token=token;
        userDetails.password=undefined
        return {userDetails,token}

    }else{
        throw new AppError("Password not matched",400)
    }
}