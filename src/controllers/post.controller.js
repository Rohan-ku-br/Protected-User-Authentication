const { v4: uuidv4 } = require('uuid')
const postModel = require('../models/post.model')
const generateCaption = require('../service/ai.service')
const uploadFile = require('../service/storage.service')

async function createPostController(req, res) {
    const file = req.file

    const base64Image = new Buffer.from(file.buffer).toString('base64')
    const caption = await generateCaption(base64Image)
    const result = await uploadFile(file.buffer, `${uuidv4()}`)


    const post = await postModel.create({
        caption: caption,
        image: result.url,
        user: req.user._id
    })

    res.status(200).json({
        message:"post create successfully!",
        post
    })
}

module.exports = {
    createPostController
}