const URL = require('../models/urlSchema')

const getShortUrl = async(req,res) => {
    const {id} = req.params
    try {
       const url = await URL.find({id})
        res.redirect(url.redirectUrl)
    } catch (error) {
         return res.status(500).json({
            success :false,
            message:'Internal server error'
        })
    }
}

const getUrl = async(req,res) => {
  try {
    const url = await URL.find({})
     return res.status(200).json({
        allUrl:url
     })
  } catch (error) {
    
  }
}
module.exports = {getShortUrl,getUrl}