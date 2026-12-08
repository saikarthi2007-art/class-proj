const mongoose=require("mongoose");

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minlength:[3,"name must be atleast 3 characters"]
    },
    age:{
        type:Number,
        required:true,
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:[8,"password must ne atleast 8 characters"],
        trim:true
    },
    role:{
        type: String,
        default: "user"
    },
    profilePhotoKey:{
        type: String,
        default: null
    }
})

module.exports=mongoose.model("User",userSchema);