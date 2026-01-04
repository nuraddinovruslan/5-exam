const express = require("express")
const cors = require("cors")
const registerLoginRoutes = require("./router/register-login.routes")
const userRoutes = require("./router/user.routes")
require("dotenv").config()
const connectDB = require("./config/db_config")

const app = express()

const PORT = process.env.PORT || 3000


app.use(cors({origin: true, credentials: true}))

connectDB()
//routers
app.use(registerLoginRoutes)
app.use(userRoutes)

app.listen(PORT, () =>  {
    console.log("ishladi: " + PORT);
    
}) 