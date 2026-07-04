const express = require("express")
const userController = require("../controllers/userController")
const { verifyToken } = require("../middlewares/authMiddleware")
const { authorizeRole } = require("../middlewares/roleMiddleware")
const router = express.Router()


router.get("/admin" ,verifyToken,authorizeRole("admin"),userController.isAdmin)
router.get("/manager" ,verifyToken,authorizeRole(["admin" , "manager"]),userController.isManager)
router.get("/user" ,verifyToken,authorizeRole(["user","manager","admin"]),userController.isUser)

module.exports = router