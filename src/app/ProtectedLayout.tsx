import {useAuth} from "./providers/AuthProvider.tsx";
import {Navigate, Outlet} from "react-router-dom";

export const ProtectedLayout = () => {
    const {status} = useAuth();

    if (status === "guest") {
        return <Navigate to="/login" />;
    }

    return <Outlet />
}