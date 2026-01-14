import sequelize  from "../databases/databases.js";

const getAll = async () => {
    const Allusuarios = await sequelize.models.Usuarios.findAll();
    return Allusuarios.map(usuario => usuario.dataValues);
}


const getById = async (id) => {
    const usuario = await sequelize.models.Usuarios.findByPk(id) // busco por clave primaria
    return usuario.dataValues // retorno solo los atributos del usuario
}

const createUser = async (body) => {
    const usuario = await sequelize.models.Usuarios.create({
        nombre: body.nombre,
        apellido: body.apellido,
        email: body.email,
        password: body.password,
    });
    return usuario.dataValues;
}

// actualizar usuario
// el id sirve para buscarlo, el body para dar los nuevos valores de los atributos del usuario
const updateUser = async (idUsuario, body) => {
    const userToUpdate = await sequelize.models.Usuarios.findByPk(idUsuario) // busco por clave primaria
    if (!userToUpdate) { // si no existe tiro error
        throw new Error("Error, no existe ese usuario")
    }

    // si no viene algun atribuo en la solicitud, tiro un error
    if (!body.nombre || !body.apellido || !body.usuario || !body.password || !body.email) {
        throw new Error("Error, falta algun dato")
    }

    // si existe seteo sus datos como lo que me dio el body
    userToUpdate.nombre = body.nombre
    userToUpdate.apellido = body.apellido
    userToUpdate.usuario = body.usuario
    userToUpdate.password = body.password
    userToUpdate.email = body.email

    // espero a que guarde en base de datos
    await userToUpdate.save()
    return userToUpdate.dataValues
}


const deleteUser = async (idUsuario) => {
    const userToDelete = await sequelize.models.Usuarios.findByPk(idUsuario) // busco usuario
    if (!userToDelete) { // si no existe tiro error
        throw new Error("Error, no existe ese usuario")
    }

    await userToDelete.destroy() // si existe lo borro
    return { mensaje: `Usuario con ID ${idUsuario} eliminado.` };
}



const userService = {
    getAll,
    getById,
    createUser,
    deleteUser,
    updateUser
};


export { userService };
