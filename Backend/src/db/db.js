const mongoose = require('mongoose')
const config = require('../config/config')

async function connectDB(){
await mongoose.connect(config.MONGO_URI)
 console.log('connected to DB')
}

module.exports = connectDB