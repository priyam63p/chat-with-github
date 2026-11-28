import env  from "dotenv";
env.config()
import { errorHandler } from "./middlewares/error.middleware";
import express from "express"
import authRoute from "./routes/auth.route"


const app=express()
app.use(express.json())

app.use(errorHandler)
app.use("/api/v1",authRoute)
export default app