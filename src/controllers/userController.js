const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
const register = async(req , res)=>{
    try{
 const { username , password , role} = req.body;
    if(!username || !password ){
        return res.status(400).json({
            message:"username , password , role are required"
        })  
    }
    const existingUser = await userModel.findOne({username});
    if(existingUser){
        return res.status(200).json({
            message:"username already exists"
        })
    }
     const newPassword = await bcrypt.hash(password , 10);
    const User = new userModel({
            username,
            password : newPassword,
            role
    })
    await User.save();
    return res.status(201).json({
        message : "User created successfully" , 
        data : User
    })
    }catch(error){
        return res.status(500).json({
            message : "Internal server error!"
        })
    }
}
const login = async(req , res)=>{
    try{
   const {username , password} = req.body
    if(!username || !password){
        return res.status(400).json({
            message:"Username,Password are required"
        })
    }
    const existingUser = await userModel.findOne({username});
    if(!existingUser){
        return res.status(400).json({
            message:"Username not found"
        })
    }
    const isMatch = await bcrypt.compare(password , existingUser.password);
    if(!isMatch){
        return res.status(200).json({
            message: "Invalid credentials..."
        })  
    }
      const token = jwt.sign({id : existingUser._id , role : existingUser.role},process.env.JWT_SECRET,{expiresIn : process.env.JWT_EXPIRES_IN})
        return res.status(200).json({
            message:"User login successfully",
            token
        })
    }catch(error){
        return res.status(500).json({
            message : "Internal server error!"
        })
    }
   
}
module.exports = {register,login}