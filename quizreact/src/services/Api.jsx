const USERS_URL = "http://localhost:5000/users";

// VALIDAR LOGIN: Busca al usuario por email y password
export const loginUser = async (email, password) => {
    try {
        const response = await fetch(`${USERS_URL}`)
        const users = await response.json();

        // Buscamos al usuario en la lista
        const usuarioValido = users.find(u =>
            u.email.toLowerCase() === email.toLowerCase() &&
            String(u.password) === String(password)
        );

        return usuarioValido || null;
    } catch (error) {
        console.error("Error en la conexión con el servidor:", error);
        return null;
    }
};

export const getAllUsers = async () => {
    try {
        const response = await fetch(USERS_URL);
        return await response.json();
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        return [];
    }
};


// REGISTRAR USUARIO: Guarda un nuevo usuario en db.json
export const registerUser = async (userData) => {
    try {
        const response = await fetch(USERS_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            // Forzamos el rol 'cliente' para nuevos registros
            body: JSON.stringify({
                ...userData,
                role: 'cliente'
            })
        });
        return response.ok;
    } catch (error) {
        console.error("Error al registrar usuario:", error);
        return false;
    }
};