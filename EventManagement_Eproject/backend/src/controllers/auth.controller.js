
let UserModel = require("../models/UserModel")
require('dotenv').config()
let jwt = require('jsonwebtoken')
let bcrypt = require('bcrypt')

let jwtsecret = process.env.jwtSecretkey

// Register User
exports.register = async (req, res) => {
    try {
        let { name, email, password, role } = req.body

        // Required fields validation
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            })
        }

        // Data type validation
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                message: "Invalid input data"
            })
        }

        name = name.trim()
        email = email.trim().toLowerCase()

        if (!name) {
            return res.status(400).json({
                message: "Name cannot be empty"
            })
        }

        // Email validation
        let emailRegex = /^\S+@\S+\.\S+$/

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            })
        }

        // Password validation
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long"
            })
        }

        // Public registration roles
        let allowedRoles = ["attendee", "exhibitor"]

        if (role && !allowedRoles.includes(role)) {
            return res.status(403).json({
                message: "You are not allowed to register with this role"
            })
        }

        // Check duplicate email
        let existingUser = await UserModel.findOne({ email: email })

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered"
            })
        }

        // Hash password
        let hashPassword = await bcrypt.hash(password, 12)

        let user = await UserModel.create({
            name: name,
            email: email,
            password: hashPassword,
            role: role || "attendee"
        })

        let safeUser = user.toObject()
        delete safeUser.password

        res.status(201).json({
            message: "Successfully registered",
            user: safeUser
        })

    } catch (e) {
        if (e.code === 11000) {
            return res.status(409).json({
                message: "Email is already registered"
            })
        }

        if (e.name === 'ValidationError') {
            return res.status(400).json({
                message: e.message
            })
        }

        res.status(500).json({
            message: "Server error",
            error: e.message
        })
    }
}


// Login User
exports.login = async (req, res) => {
    try {
        let { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            })
        }

        if (
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                message: "Invalid input data"
            })
        }

        email = email.trim().toLowerCase()

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            })
        }

        if (!jwtsecret) {
            return res.status(500).json({
                message: "JWT secret is not configured"
            })
        }

        let isuser = await UserModel.findOne({ email: email })

        if (!isuser) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        let checkpassword = await bcrypt.compare(
            password,
            isuser.password
        )

        if (!checkpassword) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }

        let token = jwt.sign(
            { id: isuser._id, role: isuser.role },
            jwtsecret,
            { expiresIn: "2d" }
        )

        let safeUser = isuser.toObject()
        delete safeUser.password

        res.status(200).json({
            message: "Successfully logged in",
            user: safeUser,
            token: token
        })

    } catch (e) {
        res.status(500).json({
            message: "Server error",
            error: e.message
        })
    }
}
