
const isAdmin = async(req,res)=>{
  res.status(200).json({
    message : "Welcome Admin"
  })
}
const isUser = async(req,res)=>{
  res.status(200).json({
    message : "Welcome User"
  })
}
const isManager = async(req,res)=>{
  res.status(200).json({
    message : "Welcome Manager"
  })
}
module.exports = {isAdmin,isUser,isManager}