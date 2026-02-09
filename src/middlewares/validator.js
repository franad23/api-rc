// const validateUserBody = (req, res, next) => {
//     const {body} = req;
//     if (!body?.name) { //-> null || undefined
//         return res.status(400).json({
//             success: false,
//             message: 'Falta name'
//         })
//     } else if (!body?.lastname) {
//         return res.status(400).json({
//             success: false,
//             message: 'Falta lastname'
//         })
//     }
//     next();
// };

// export {
//     validateUserBody
// }

import { validationResult } from "express-validator";

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array() });
  }
  next();
};

export {
    validate
}