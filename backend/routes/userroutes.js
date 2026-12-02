const express=require("express")
const router=express.Router();

const {registerUser, loginUser,  getUsers}=require("../controller/usercontroller");
const authmiddleware = require("../middleware/authmiddle");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getUsers
)

module.exports=router;