import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()

app.use(cors({ //to allow cross-origin requests
    origin: process.env.CORS_ORIGIN,// specifyng the cor 
    credentials:true
}))

app.use(express.json({limit:"16kb"})) // to Limit the data but only for json
app.use(express.urlencoded({extended:true,limit:"16kb"})) // optional : change separators like anshul+patidar or anshul%20patidar
app.use(express.static("public")) // to store some public assets
app.use(cookieParser()) // to perform CRUD operations on User's Browser and only done by Server

// // Routes Imports
// import userRouter from './routes/user.routes.js'

// // Routes Declarations
// app.use("/api/v1/users",userRouter)
// // http://localhost:8000/api/v1/users/
app.get("/api/v1/healthcheck", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is healthy and ready!"
    });
});
export { app }