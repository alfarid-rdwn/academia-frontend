import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import DashboardPage from "../pages/Dashboard/DashboardPage";
import SchedulePage from "../pages/Schedule/SchedulePage";
import AssignmentPage from "../pages/Assignment/AssignmentPage";
import ProfilePage from "../pages/Profile/ProfilePage";
import LoginPage from "../pages/Login/LoginPage";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import RegisterPage from "../pages/Register/RegisterPage";
import ForgotPasswordPage from "../pages/ForgotPassword/ForgotPasswordPage";

function AppRoutes() {

    const location = useLocation();

    return (

        <AnimatePresence mode="wait">

            <Routes
                location={location}
                key={location.pathname}
            >

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/schedule"
                    element={
                        <ProtectedRoute>
                            <SchedulePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/assignments"
                    element={
                        <ProtectedRoute>
                            <AssignmentPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <ProfilePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPasswordPage />}
                />

            </Routes>

        </AnimatePresence>

    );

}

export default AppRoutes;