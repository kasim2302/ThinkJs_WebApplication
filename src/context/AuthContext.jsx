import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for logged in user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const register = (name, email, password) => {
        // Check if user already exists
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const existingUser = storedUsers.find(u => u.email === email);
        
        if (existingUser) {
            return false; // Email already taken
        }

        const newUser = { 
            id: Date.now(), 
            name, 
            email, 
            password, // In a real app, never store plain text passwords!
            avatar: `https://ui-avatars.com/api/?name=${name}&background=random` 
        };
        
        // Save to "Database"
        const updatedUsers = [...storedUsers, newUser];
        localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));

        // Auto login
        // Remove password from session storage for safety (even though it's local)
        const { password: _, ...userForSession } = newUser;
        localStorage.setItem('user', JSON.stringify(userForSession));
        setUser(userForSession);
        return true;
    };

    const login = (email, password) => {
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const userFound = storedUsers.find(u => u.email === email && u.password === password);

        if (userFound) {
            const { password: _, ...userForSession } = userFound;
            localStorage.setItem('user', JSON.stringify(userForSession));
            setUser(userForSession);
            return true;
        }
        
        return false;
    };

    const updateProfile = (updatedData) => {
        if (!user) return false;
        
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const userIndex = storedUsers.findIndex(u => u.email === user.email);
        
        if (userIndex === -1) return false;
        
        const currentUser = storedUsers[userIndex];
        
        // Update fields
        const updatedUser = {
            ...currentUser,
            name: updatedData.name || currentUser.name,
            password: updatedData.password || currentUser.password,
            avatar: updatedData.avatar || currentUser.avatar || `https://ui-avatars.com/api/?name=${updatedData.name || currentUser.name}&background=random`
        };
        
        // Save back to storedUsers
        storedUsers[userIndex] = updatedUser;
        localStorage.setItem('registeredUsers', JSON.stringify(storedUsers));
        
        // Update current session
        const { password: _, ...userForSession } = updatedUser;
        localStorage.setItem('user', JSON.stringify(userForSession));
        setUser(userForSession);
        
        return true;
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        register,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
