const jwt = require("jsonwebtoken")
const userModel = require("../models/userModel")
const verifyToken = async(req , res , next)=>{
    try{
        const authHeader = req.headers.authorization || req.headers.Authorization
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                message:"No token provided"
            })
        }
        const token = authHeader.split(" ")[1]
        // console.log("--------------" , token);
        // check token if valid or not
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        // console.log("-----------------" , decoded);
        const user = await userModel.findById(decoded.id).select("-password");
        // console.log(user);
        if(!user){
            return res.status(401).json({
                message:"User not found"
            })
        }
        req.user = user
        next()  
    }catch(err){
        return res.status(401).json({
            message:"No token provided or token is invalid", 
        })
    }
}

module.exports = {verifyToken}