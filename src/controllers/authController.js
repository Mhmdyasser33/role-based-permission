const { userRegister, userLogin } = require("../service/authService");

const register = async (req, res) => {
    try {
        const result = await userRegister(req.body);
        return res.status(201).json({
            message: "User created successfully",
            data: result
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message : error.message || "Internal server error!"
        })
    }
};

const login = async (req, res) => {
    try {
        const result = await userLogin(req.body);
        return res.status(200).json({
            message: "User login successfully",
            token: result.token,
            user: result.user
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message : error.message || "Internal server error!"
        })
    }
};

module.exports = { register, login };
