import { validateToken } from "../helpers/jwt.js";

function validateJwtRequest (req, res, next) {
    try {
        const { authorization } = req.headers;
        if (!authorization) {
            return res.status(401).json({
                success: false,
                message: 'Debes loguearte primero'
            })
        }
        const authToken = validateToken(authorization);
        if (!authToken.success) {
            return res.status(401).json({
                success: false,
                message: authToken.message
            })
        }
        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export {
    validateJwtRequest
}