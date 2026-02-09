import { Router } from "express";
import userAuth from "../models/userAuth.js";
import bcrypt from "bcryptjs";
import { createToken } from "../helpers/jwt.js";
import { validateJwtRequest } from "../middlewares/validateJwt.js";

const authRoutes = Router();

authRoutes.post('/register', async (req, res) => {
    try {
        const { body } = req;
        const userFound = await userAuth.findOne({email: body.email}) // -> User encontrado o null
        if (userFound) {
            return res.status(409).json({
                success: false,
                message: 'Usuario ya registrado por favor loguearse'
            })
        }
        const passwordHashed = await bcrypt.hash(body.password, 10);
        body.password = passwordHashed;
        await userAuth.create(body);
        res.status(200).json({
            success: true,
            message: 'Usuario registado'
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
})

authRoutes.post('/login', validateJwtRequest, async (req, res) => {
    try {
        const { email, password } = req.body;
        const userFound = await userAuth.findOne({email});
        if (!userAuth) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado, por favor registrarse'
            })
        };
        const passwordOk = await bcrypt.compare(password, userFound.password);
        if (!passwordOk) {
            return res.status(401).json({
                success: false,
                message: 'Contraseña Incorrecta'
            })
        }
        const token = createToken(JSON.stringify(userFound));
        res.status(200).json({
            success: true,
            message: 'Usuario Logueado',
            token
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
})

export {
    authRoutes
}