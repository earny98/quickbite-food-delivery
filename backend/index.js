import express from "express"
import dotenv  from "dotenv"
import connectDb from "./config/db.js"
import cookieParser from "cookie-parser"
dotenv.config()
import authRouter from "./routes/auth.route.js"
import cors from "cors"


const app = express()
const port = process.env.PORT || 5000
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.json())  //middleware global app is express and use is i will work on all route. converting fronend data into json 
app.use(cookieParser())
app.use("/api/auth",authRouter)

app.listen(port, () =>{
    connectDb()
    console.log(`server started at ${port}`)
})