import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import conndb from "./db/db.js"
import router from './routes/auth.routes.js'
import userrouter from './routes/user.routes.js'


dotenv.config();
const app = express()
const PORT  = process.env.PORT || 4000

const allowedOrigin  = ['http://localhost:5173']
app.use(express.json({  strict: false}));
app.use(cookieParser());
app.use(cors({origin:allowedOrigin,credentials:true}));
conndb()

app.get("/" , (req,res)=>{
    res.status(200).send("API working")
})
app.use("/api/auth",router)
app.use("/api/user",userrouter)
app.listen(PORT , ()=>{
    console.log(`The server is running on port-${PORT}  `)
})