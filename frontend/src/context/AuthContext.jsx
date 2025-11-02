import { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";

// Create the context
const AuthContext = createContext();

// Create the provider component
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    // You could also add a 'user' state here
    // const [user, setUser] = useState(null);

    // This effect runs when the 'token' state changes
    useEffect(() => {
        if (token) {
            // Set token in localStorage
            localStorage.setItem('token', token);
            
            // Set token in axios default headers for all future requests
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            // You could fetch the user's profile here
            // e.g., getMe();
        } else {
            // Remove token from localStorage and axios headers
            localStorage.removeItem('token');
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);

    // Login function
    const login = async (username, password) => {
        try {
            const res = await axios.post('http://localhost:9000/api/auth/login', { 
                username, 
                password 
            });
            setToken(res.data.token);
            return res; // Return response for success handling
        } catch (err) {
            console.error('Login failed:', err.response.data.msg);
            throw err; // Re-throw error for the component to catch
        }
    };

    // Logout function
    const logout = () => {
        setToken(null);
        // setUser(null);
    };
    
    // Register function (similar to login)
    const register = async (username, password) => {
         try {
            const res = await axios.post('http://localhost:9000/api/auth/register', { 
                username, 
                password 
            });
            setToken(res.data.token); // Log in the user immediately after register
            return res;
        } catch (err) {
            console.error('Registration failed:', err.response.data.msg);
            throw err;
        }
    };

    // The value provided to all consuming components
    const contextValue = {
        token,
        login,
        logout,
        register
        // user, (if you add user state)
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

// Create a custom hook for easy access to the context
export const useAuth = () => {
    return useContext(AuthContext);
};