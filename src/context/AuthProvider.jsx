import {useState, useEffect} from "react";
import {onAuthStateChanged} from "firebase/auth";
import { AuthContext } from "./context";
import { auth } from "../services/firestore";


function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currUser) => {
            setUser(currUser);
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{user, isLoading}}>
            {children}
        </AuthContext.Provider>

    )
}

export default AuthProvider;