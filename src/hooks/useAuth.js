import { useContext } from "react";
import { AuthContext } from "../context/context";

export const useAuth = () => {
    const contextValue = useContext(AuthContext);
    return contextValue;
};