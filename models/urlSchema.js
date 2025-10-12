const mongoose = require('mongoose')

const urlSchema = new mongoose.Schema({
    shortId :{
        type:String,
        required:true
    },
    reDirectUrl:{
        type:String
    }
},{timestamps:true})

const URL = mongoose.model('URL',urlSchema)

module.exports = URL