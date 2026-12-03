const user = require("../models/user")
const User=require("../models/user")
const getUsers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "data fetched successfully",
            data: users
        })
    }
    catch(errors){
        res.status(500).json({
            success:false,
            message: "data isnt fetched"
        })

    }
}

const getUserbyId=async(req,res)=>{
    try{
        const userdatabyid=await User.find(req.user.id).select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data: userdatabyid
        })
    }
    catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
module.exports={getUsers,getUserbyId}
