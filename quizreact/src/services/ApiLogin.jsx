const API_URL = "http://localhost:5000/users";

export const loginUser = async (email, password) => {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            console.error("Error: El servidor no responde. ¿Ejecutaste npx json-server?");
            return null;
        }

        const usuarios = await response.json();

        // Buscamos al usuario en la lista que nos dio el db.json
        const usuarioEncontrado = usuarios.find(u => 
            u.email.trim().toLowerCase() === email.trim().toLowerCase() && 
            String(u.password) === String(password)
        );

        return usuarioEncontrado || null;
    } catch (error) {
        console.error("Error de conexión:", error);
        return null;
    }
};