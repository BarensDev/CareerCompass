import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Loader from "./Loader.jsx";

const PublicRoute = ({children}) => {
    const {user, isLoading} = useAuth();
    if (isLoading) {
        return <Loader size={240} fullPage />;
    }
    if (user) {
        return <Navigate to="/" replace />;
    }
    return children;
};

export default PublicRoute;