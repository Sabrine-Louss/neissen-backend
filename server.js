const express = require("express")
const app = express()
require("dotenv").config()
app.use(express.json())
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
const connectDB = require("./config/connectDB")
connectDB()
app.use("/api",require("./routes/personRoutes"))


const PORT = process.env.PORT
app.listen(PORT,()=> console.log("my server is running on port:",PORT))