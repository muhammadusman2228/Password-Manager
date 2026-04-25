const mongoose=require('mongoose')

const connectdb=async()=>{


   await mongoose.connect(process.env.MONGOOSE_URI)
   console.log("database connected successfully")
}
module.exports=connectdb