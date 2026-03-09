import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../../services/Api';
import './Register.css';
import Swal from 'sweetalert2';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        const success = await registerUser(formData);

        if (success) {
            // Guardamos la sesión automáticamente para el nuevo usuario
            const newUserSession = { ...formData, role: 'cliente' };
            localStorage.setItem('user_session', JSON.stringify(newUserSession));

            alert("¡Cuenta creada con éxito! Bienvenido.");
            navigate('/cliente');
        } else {
            alert("Error al crear la cuenta.");
        }
    };

    return (
        <div className="auth-card-container">
            <form className="auth-form" onSubmit={handleRegister}>
                <h2 className="title-green">Crear Cuenta</h2>
                <div className="input-group">
                    <label>Nombre Completo</label>
                    <input type="text" onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div className="input-group">
                    <label>Email</label>
                    <input type="email" onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                </div>
                <div className="input-group">
                    <label>Contraseña</label>
                    <input type="password" onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
                </div>
                <button type="submit" className="btn-submit">REGISTRARME</button>
            </form>
        </div>
    );
};

export default Register;