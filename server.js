const express = require('express')
require('dotenv').config()

const app = express()

app.get('/', (req,res) => {
    res.send("Hello")
})

const PORT  = process.env.PORT || 4000

app.listen(PORT,() => {
    console.log(`server listen on http://localhost:${PORT}`);
    
})