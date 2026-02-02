const express = require('express')
const authRouter = require('./routes/auth.routes')
const cookieparser = require('cookie-parser')
const postRouter = require('./routes/post.routes')

const app = express()
app.use(express.json())
app.use(cookieparser())

app.use('/auth', authRouter)
app.use('/api/post', postRouter)

module.exports = app;