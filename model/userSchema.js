const mongoose = require('mongoose');
const {Schema} = mongoose
const {}




const userschema = new Schema({
    name: String,
    email: String,
    password: String,
})

module.exports = mongoose.model("Userlist", userschema)