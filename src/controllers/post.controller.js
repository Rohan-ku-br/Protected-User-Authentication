
const postModel = require('../routes/post.routes')
const generateCaption = require('../service/ai.service')

async function createPostController(req, res){
    const file = req.file
    
    const base64Image = new Buffer.from(file.buffer).toString('base64')
    const caption = await generateCaption(base64Image)

    

    res.json({
        caption
    })
}

module.exports = {
    createPostController
}