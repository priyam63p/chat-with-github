import env  from "dotenv";
env.config()
import { errorHandler } from "./middlewares/error.middleware";
import express from "express"
import repoRoute from "./routes/repo.route"
import authRoute from "./routes/auth.route"


const app=express()
app.use(express.json())



app.use("/api/v1",repoRoute)

app.use(errorHandler)
app.use("/api/v1",authRoute)
export default app