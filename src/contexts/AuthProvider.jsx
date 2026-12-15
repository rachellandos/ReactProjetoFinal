import { useState } from "react";
import { AuthContext } from "./AuthContext";
import api from "../services/api";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem("user") ?? "null")
    );

    const login = async (credentials) => {
        try {
            const response = await api.post("/login", credentials);
            const data = response.data;
            setUser(data);
            localStorage.setItem("user", JSON.stringify(data));  
            return data;
        
        } catch(error) {
            console.log("erro", error)
            return null;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};