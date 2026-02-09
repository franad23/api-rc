import jwt from 'jsonwebtoken';

const firma = 'Franco123';

function createToken (payload) {
    return jwt.sign(payload, firma)
} 

function validateToken (token) {
    try {
        return {
            success: true, 
            token: jwt.verify(token, firma)
        }
    } catch (error) {
        return {
            success: false,
            message: error.message
        }
    }
}

export {
    validateToken, createToken
}