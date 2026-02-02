const userModel = require('../models/user.models')
const jwt = require('jsonwebtoken')

async function authMiddleware(req, res, next) {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "token not found please login..."
        })
    }

    try {
        const decode = await jwt.verify(token, process.env.jwt_secret)

        const user = await userModel.findOne({
            _id: decode.id
        }).select("-password -__v")

        req.user = user;
        next();

        // res.status(200).json({
        //     message: "user data fetch successfully",
        // })
    }
    catch (err) {
        return res.status(401).json({
            message: `not valid token, ${err}`
        })
    }



}

module.exports = authMiddleware