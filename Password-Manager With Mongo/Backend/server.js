const server=require('./src/app')
require("dotenv").config()
const connectdb=require("./src/db/connect.db")
connectdb()
server.listen(3000,()=>{
    console.log("Server is starting at https://localhost:3000")
})