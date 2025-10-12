const URL = require('../models/urlSchema')

const getShortUrl = async(req,res) => {
    try {
       const url = await URL.find({})
        res.redirect(url.redirectUrl)
    } catch (error) {
         return res.status(500).json({
            success :false,
            message:'Internal server error'
        })
    }
}
module.exports = getShortUrl