import React from 'react';
import NavbarAdmin from '../components/NAVBAR/NavbarAdmin';
import DashboardAdmin from '../components/ADMIN/DashboardAdmin';

const Admin = () => {
    return (
        <div className="container mt-4">
            <NavbarAdmin />
            <DashboardAdmin />
        </div>
    );
};

export default Admin;