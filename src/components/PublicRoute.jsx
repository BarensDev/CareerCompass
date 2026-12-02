import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { AnimatedCompass } from "./ProtectedRoute";

const PublicRoute = ({children}) => {
    const {user, isLoading} = useAuth();
    if (isLoading) {
        return <AnimatedCompass size={240} spinning />;
    }
    if (user) {
        return <Navigate to="/" replace />;
    }
    return children;
};

export default PublicRoute;