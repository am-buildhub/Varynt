import React from "react";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import Register from "../pages/Register";
import { Route, Routes } from "react-router";
import AuthLayout from "../components/common/AuthLayout";

const AppRoute = () => {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
     

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
    </Routes>
  );
};

export default AppRoute;
