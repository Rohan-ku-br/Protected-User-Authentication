const userModel = require('../models/user.models')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
// const cookie = require('cookie-parser')

async function registerController(req, res) {
    const { username, password } = req.body;

    const isuser = await userModel.findOne({
        username
    })

    if (isuser) {
        return res.status(401).json({
            message: "username already exist..."
        })
    }
    const hashPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username, password: hashPassword
    })

    const token = jwt.sign({ id: user._id }, process.env.jwt_secret)

    res.cookie("token", token, {
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    })
    res.status(201).json({
        message: "User register successfully!!!.",


    })
}

async function loginController(req, res) {
    const { username, password } = req.body;

    const user = await userModel.findOne({
        username: username
    })

    if (!user) {
        return res.status(401).json({
            message: "username can't match [invalid username]"
        })
    }

    const isPassword = await bcrypt.compare(password, user.password)
    if (!isPassword) {
        return res.status(401).json({
            message: "invalid password!"
        })
    }

    const token = await jwt.sign({ id: user._id }, process.env.jwt_secret)
    res.cookie("token", token)

    res.status(200).json({
        message: "user login successfully!"
    })

}


async function userController(req, res) {
    const { token } = req.cookies

    if (!token) {
        return res.status(401).json({
            message: "token not found please login..."
        })
    }

    // try {
    //     const decode = await jwt.verify(token, process.env.jwt_secret)

    //     const user = await userModel.findOne({
    //         _id: decode.id
    //     }).select("-password -__v")

    //     res.status(200).json({
    //         message: "user data fetch successfully",
    //         user
    //     })
    // }
    // catch (err) {
    //     return res.status(401).json({
    //         message: `not valid token, ${err}`
    //     })
    // }



}


async function logoutController(req, res) {

    res.clearCookie("token")

    res.status(200).json({
        message: "logout user successfully!"
    })

}

module.exports = {
    registerController,
    loginController,
    userController,
    logoutController
}