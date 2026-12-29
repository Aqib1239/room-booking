import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute2 = () => {
    let admin = null;
    try {
        admin = JSON.parse(localStorage.getItem('admin') || 'null');
    } catch {
        admin = null;
    }
    return admin && admin.username ? <Outlet /> : <Navigate to="/adminlogin" replace />;
};

export default PrivateRoute2;
