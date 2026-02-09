import { body, param } from 'express-validator';

const userBodyNameValidator = 
    body('name')
    .notEmpty()
    .withMessage('El name es obligatorio')
    .isLength({ min: 2 })
    .withMessage('El nombre debe tener al menos 2 caracteres de largo')
    .isLength({ max: 255 })
    .withMessage('El nombre como maximo debe tener 255 caracteres')
    .trim()

const userBodylastnameValidator = 
    body('lastname')
    .notEmpty()
    .withMessage('El lastname es obligatorio')
    .isLength({ min: 2 })
    .withMessage('El nombre debe tener al menos 2 caracteres de largo')
    .isLength({ max: 255 })
    .withMessage('El nombre como maximo debe tener 255 caracteres')
    .trim()

const userIdValidator = 
    param('id')
    .isMongoId()
    .withMessage('Id inválido')

export {
    userBodyNameValidator,
    userBodylastnameValidator,
    userIdValidator
}

