import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/Api';
import Swal from 'sweetalert2';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();

        const usuarioValido = await loginUser(email, password);

        if (usuarioValido) {
            // Guardamos la sesión para usarla en otras páginas
            localStorage.setItem('user_session', JSON.stringify(usuarioValido));

            if (usuarioValido.role === 'admin') {
                try {
                    // Verificar si es el único admin
                    const response = await fetch("http://localhost:5000/users");
                    const allUsers = await response.json();
                    const admins = allUsers.filter(u => u.role === 'admin');

                    if (admins.length === 1) {
                        Swal.fire('¡Éxito!', 'Bienvenido Administrador (Acceso Cliente)', 'success');
                        navigate('/admin'); // Redirige al panel de administración
                    } else {
                        Swal.fire('¡Éxito!', 'Bienvenido al Panel de Administración', 'success');
                        navigate('/admin');
                    }
                } catch (error) {
                    console.error("Error checking admins:", error);
                    // Fallback in case of server error
                    Swal.fire('¡Éxito!', 'Bienvenido', 'success');
                    navigate('/cliente');
                }
            } else {
                Swal.fire('¡Éxito!', `Hola ${usuarioValido.name}, bienvenido a la tienda`, 'success');
                navigate('/cliente');
            }
        } else {
            Swal.fire('Error', 'Correo o contraseña incorrectos', 'error');
        }
    };


    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
            <form onSubmit={handleLogin}>
                <h2 style={{ textAlign: 'center' }}>Iniciar Sesión</h2>
                <div style={{ marginBottom: '15px' }}>
                    <label>Email:</label>
                    <input
                        type="email"
                        style={{ width: '100%', padding: '10px' }}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label>Contraseña:</label>
                    <input
                        type="password"
                        style={{ width: '100%', padding: '10px' }}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" style={{ width: '100%', padding: '10px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Ingresar
                </button>
            </form>
        </div>
    );
};

export default Login;