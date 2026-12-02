
exports.checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({
                    message: "please login first"
                })
            }

            if (!allowedRoles.includes(req.user.role)) {
                return res.status(403).json({
                    message: "you are not allowed to access this route"
                })
            }

            next()

        } catch (e) {
            res.status(500).json({
                message: "server error",
                error: e.message
            })
        }
    }
}
