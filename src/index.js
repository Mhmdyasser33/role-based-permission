const express = require("express")
const dotenv = require("dotenv").config();
const authRoute = require("./routes/authRoute")
const userRoute = require("./routes/userRoute")
const dbConnect = require("./config/db")
const port = process.env.PORT || 5001
dbConnect();
const app = express();
app.use(express.json())
app.use("/api/auth" , authRoute);
app.use("/api/user" , userRoute);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    
});
