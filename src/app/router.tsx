import { createBrowserRouter } from "react-router-dom";
import { LoginPage } from "../features/auth/ui/LoginPage.tsx";
import { RegisterPage } from "../features/auth/ui/RegisterPage.tsx";
import {HomePage} from "../features/home/ui/HomePage.tsx";
import {ProtectedLayout} from "./ProtectedLayout.tsx";

export const router = createBrowserRouter([
    {path: "/login", element: <LoginPage />},
    {path: "/register", element: <RegisterPage />},
    {
        element: <ProtectedLayout />,
        children: [
            {path: "/", element: <HomePage />}
        ]
    }
])