const express = require('express')
const router = express.Router()
const postUrlController = require('../controllers/urlController')
const getShortUrl = require('../controllers/getUrlController')

router.post('/url',postUrlController)
router.get('/redirect/:shortid',getShortUrl)

module.exports = router