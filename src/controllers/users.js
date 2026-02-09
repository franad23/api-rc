import User from '../models/user.js'

const getAllUsers = async  (_, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            success: true,
            message: 'Usuarios obtenidos correctamente',
            data: users
        });
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'Error interno del server'
        })
    }
};

const getUser = async (req, res) => {
    const { id } = req.params;
    try {
        const usuarioEncontrando = await User.findById(id);
        if (!usuarioEncontrando) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Usuario encotrando',
            data: usuarioEncontrando,
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error interno del server' + error.message
        })
    }
}

const createUser = async (req, res) => {
    const {body} = req;
    try {
        await User.create(body);
        res.status(201).json({
            success: true,
            message: 'Usuario creado correctamente'
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error interno del server'
        })
    }
}

const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const userEncontrado = await User.findById(id);
        if (!userEncontrado) {
            return res.status(404).json({
                success: false,
                message: 'Error al borrar, usuario no existe',
            });
        }
        await User.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: 'Usuario borrado correctamente'
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error interno del server'
        })
    }
}

const updateUser = (req, res) => {
    const {id} = req.params;
    const {body} = req;
    try {
        const userEncontrado = usersDB.find(user => user.id == id);
        if (!userEncontrado) {
            return res.status(404).json({
                success: false,
                message: 'Error al modificar, usuario no existe',
            });
        }
        usersDB.map(user => {
            if (user.id == id) {
                user.name = body.name || user.name;
                user.lastname = body.lastname || user.lastname;
            }
        })
        res.status(200).json({
            success: true,
            message: "Usuario modificado Correctamente"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error interno del server'
        })
    }
}

export {
    getAllUsers,
    getUser,
    createUser,
    deleteUser,
    updateUser,
}