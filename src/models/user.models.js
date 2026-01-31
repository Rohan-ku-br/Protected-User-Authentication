const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String
    }
})

const userModel = mongoose.model('authuser', userSchema);

module.exports = userModel;