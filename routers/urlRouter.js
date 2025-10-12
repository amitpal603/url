const express = require('express')
const router = express.Router()
const postUrlController = require('../controllers/urlController')
const {getShortUrl,getUrl} = require('../controllers/getUrlController')

router.post('/post',postUrlController)
router.get('/redirect/:shortid',getShortUrl)
router.get('/getUrl',getUrl)

module.exports = router