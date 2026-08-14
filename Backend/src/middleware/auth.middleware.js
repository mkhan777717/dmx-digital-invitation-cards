const jwt = require("jsonwebtoken");

async function authMiddleware(req, res, next) {


    // console.log("Cookies:", req.cookies);
    // console.log("Headers Cookie:", req.headers.cookie);

    try {
        let token = req.cookies.token

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized: No token Found"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded;

        next();

    } catch (err) {
        return res.status(401).json({
            message: "Invalid token"
        })
    }
};

module.exports = authMiddleware