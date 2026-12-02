
let jwt = require('jsonwebtoken')
require('dotenv').config()

let jwtsecret = process.env.jwtSecretkey

exports.verifyToken = (req, res, next) => {
    try {
        if (!jwtsecret) {
            return res.status(500).json({
                message: "JWT secret is not configured"
            })
        }

        let authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({
                message: "token is required"
            })
        }

        let token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader

        if (!token) {
            return res.status(401).json({
                message: "invalid token format"
            })
        }

        let user = jwt.verify(token, jwtsecret)

        if (!user.id || !user.role) {
            return res.status(401).json({
                message: "invalid token payload"
            })
        }

        req.user = {
            id: user.id,
            role: user.role
        }

        next()

    } catch (e) {
        return res.status(401).json({
            message: "invalid or expired token"
        })
    }
}
