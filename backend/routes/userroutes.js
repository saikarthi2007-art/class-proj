const express=require("express")
const router=express.Router();

const { getUsers, getUserbyId } = require("../controller/usercontroller");
const authmiddleware = require("../middleware/authmiddle");
const authorizedrole = require("../middleware/rolemiddleware");

router.get("/getusers",authmiddleware,authorizedrole("admin"),getUsers)
router.get("/getuserbyid",authmiddleware,getUserbyId)

module.exports=router;
