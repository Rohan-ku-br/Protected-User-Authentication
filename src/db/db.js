const mongoose = require('mongoose')

function connectdb (){
    mongoose.connect(process.env.MONGOSEDB_URL)
    .then(()=>{
        console.log('mongoose connect successfully!');        
    })
    .catch((err)=>{
        console.log(`connection failed with mongoose, ${err}`);
        
    })
}

module.exports = connectdb;