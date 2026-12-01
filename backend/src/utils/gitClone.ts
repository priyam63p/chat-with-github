import {exec} from 'child_process'
import { promisify } from 'util'
import { AppError } from './AppError'

const asyncExecute=promisify(exec)


export const cloneRepository=async (command:string)=>{
    try{
        const {stdout,stderr}=await asyncExecute(command)
        // if(stderr){
        //     throw new AppError("Something went error",400)
        // }
        // return `Repository cloned successfully ${stdout}`
    }catch(error){
        throw new AppError("Repository link invalid",400)
    }

}