
import connectDB from "./db/index.js";
import { app } from "./app.js";

connectDB()
.then(()=>{
    app.on("error",(error)=>{
        console.log("App Error : ",error)
        throw error
    })
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`◉ Server is Running on Port : ${process.env.PORT}`)
    }) 
})
.catch((err)=>{
    console.log("MongoDB Connection Failed : ",err);
})

