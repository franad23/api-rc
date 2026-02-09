import { Router } from "express";
import { getAllUsers, getUser, createUser, deleteUser, updateUser } from '../controllers/users.js'
import { validate } from "../middlewares/validator.js";
import { userBodyNameValidator, userBodylastnameValidator, userIdValidator } from "../middlewares/userbody.js";

const userRoutes = Router();

userRoutes.get('/', getAllUsers);

userRoutes.get('/:id', userIdValidator, validate, getUser)

userRoutes.post('/',
    userBodyNameValidator,
    userBodylastnameValidator,
    validate,
    createUser
)

userRoutes.delete('/:id', userIdValidator, validate, deleteUser)

userRoutes.patch("/:id",
    userIdValidator,
    userBodyNameValidator,
    userBodylastnameValidator,
    validate,
    updateUser);

export default userRoutes;