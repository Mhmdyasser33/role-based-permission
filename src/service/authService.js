const userModel = require("./../models/userModel")
const jwt = require("jsonwebtoken") 
const bcrypt = require("bcryptjs")
const userRegister = async({username , password , role})=>{
    if(!username || !password ){
        const error = new Error("username , password , role are required")
        error.statusCode = 400
        throw error
    }
    const existingUser = await userModel.findOne({username});
    if(existingUser){
        const error = new Error("username already exists")
        error.statusCode = 400
        throw error
    }
     const newPassword = await bcrypt.hash(password , 10);
    const User = new userModel({
            username,
            password : newPassword,
            role
    })
    await User.save();
    return User;

}

const userLogin = async({username , password})=>{
     if(!username || !password){
       const error = new Error("Username,Password are required")
       error.statusCode = 400
       throw error
    }
    const existingUser = await userModel.findOne({username});
    if(!existingUser){
      const error = new Error("Username not found")
      error.statusCode = 400
      throw error
    }
    const isMatch = await bcrypt.compare(password , existingUser.password);
    if(!isMatch){
       const error = new Error("Invalid credentials...")
       error.statusCode = 400
       throw error
    }
      const token = jwt.sign({id : existingUser._id , role : existingUser.role},process.env.JWT_SECRET,{expiresIn : process.env.JWT_EXPIRES_IN})
       return {
        token,
        user : {
            id : existingUser._id,
            username : existingUser.username,
            role : existingUser.role
        }
       }
}
module.exports = {userRegister,userLogin}