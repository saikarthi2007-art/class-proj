const express=require("express")
const cors=require("cors")

const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const userRoutes=require("./routes/userroutes")
const authRoutes=require("./routes/authroutes")
const taskRoutes=require("./routes/taskroutes")
const errorhandling = require("./middleware/errorhandling")
const ratelimit=require("./middleware/ratelimitmiddleware")

const app=express()

const allowedOrigins=[
    "http://localhost:5173","https://class-proj-beta.vercel.app"
]

const corsoptions={
    origins: function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
    
        if(!allowedOrigins.includes(origin)){
            callback(null,true)
        }
        else{
            callback(new Error("Not allowed by cors"))
        }
    },
    methods :["GET","PORT","PUT","DELETE","PATCH"],
    allowedHeader:["content-type","Authorization"]
}
    
app.use(cors(corsoptions))
app.use(express.json())



app.use("/api/users",ratelimit,userRoutes);
app.use("/api/auth",ratelimit,authRoutes)
app.use("/api/tasks",taskRoutes)
app.use(errorhandling)

app.listen(5000,()=>{
    console.log("server is running on port 5000")
})
