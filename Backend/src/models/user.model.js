const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: [true,"Username required"],
        unique: [true,"Username must be unique"]
    },
    email:{
        type: String,
        required: [true,"Email required"],
        unique: [true,"Email must be unique"]
    },
    password:{
        type: String,
        required: [true,"Password required"]        
    },
    verified:{
        type: Boolean,
        default: false
    }
})
const userModel = mongoose.model("users",userSchema)
module.exports = userModel