import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
    let user = null;
    try {
        user = JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
        user = null;
    }
    return user && user.email ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
