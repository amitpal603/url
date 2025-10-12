const express = require('express')
require('dotenv').config()
const connectDB = require('./config/db')
const urlRouter = require('./routers/urlRouter')

const app = express()
app.use(express.json())
app.use('/url',urlRouter)
connectDB()
app.get('/', (req,res) => {
    res.send("Hello")
    
})

const PORT  = process.env.PORT || 4000

app.listen(PORT,() => {
    console.log(`server listen on http://localhost:${PORT}`);
    
})