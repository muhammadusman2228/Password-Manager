const mongoose=require('mongoose')
const mySchema= new mongoose.Schema({
    id:String,
    site:String,
    username:String,
    password:String

})
const dataModel=mongoose.model("myCollection",mySchema)
module.exports=dataModel