const URL = require('../models/urlSchema')
const shortid = require('shortid')

const postUrlController = async(req,res) => {
    const {url} = req.body
   const shortUrlId = shortid.generate()
    try {
         if(!url){
        return res.status(404).json({
            message:'please enter url'
        })
    }

    const postUrl = new URL({shortId:shortUrlId, reDirectUrl:url})
    await postUrl.save()

    return res.status(201).json({
        success:true,
        message:"create short url your given url"
    })
    } catch (error) {
        return res.status(500).json({
            success :false,
            message:'Internal server error'
        })
    }
}
module.exports = postUrlController