 import { Pinecone } from "@pinecone-database/pinecone";
 import { AppError } from "./AppError";

 const PINECONE_API_KEY=process.env.PINECONE_API_KEY
 if(!PINECONE_API_KEY){
    throw new AppError("Pinecone API key is missing",400)
 }

 const pc=new Pinecone({
    apiKey:PINECONE_API_KEY
 })

export async function createPineconIndex(indexName:string) {
    try{
        const pineconeIndexName=indexName
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g,"-")
            .replace(/^-+|-+$/g,"")
            .slice(0,45)

        if(!pineconeIndexName){
            throw new AppError("Invalid Pinecone index name",400)
        }

        const existingIndexes=await pc.listIndexes()
    const alreadyExists=existingIndexes.indexes?.some(
        (idx)=>idx.name===pineconeIndexName
    )

    if(alreadyExists){
        throw new AppError(`Index "${pineconeIndexName}" already exists`,400)
    }
    await pc.createIndex({
        name:indexName,
        dimension:3072,
        metric:'cosine',
        spec:{
            serverless:{
                cloud:'aws',
                region:'us-east-1'
            },
        },
        waitUntilReady:true


    });
    return pineconeIndexName

    }catch(error){
        console.log("Error occur during creating index:->",error)
        throw new AppError(`Error occur during creating index:->`,400)
    }
    
    
}