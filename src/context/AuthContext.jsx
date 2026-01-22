import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [pendingUser, setPendingUser] = useState(null); // For verification flow

    useEffect(() => {
        // Check local storage for logged in user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const register = (data) => {
        // Check if user already exists
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const existingUser = storedUsers.find(u => u.email === data.email);
        
        if (existingUser) {
            return { success: false, message: 'Email already registered' };
        }

        // Generate a mock verification code
        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        
        // In a real app, send this via email API
        console.log(`[MasterJs Auth] Verification Code for ${data.email}: ${verificationCode}`);
        alert(`Verification Code for Demo: ${verificationCode}`); // Alert for demo convenience

        const newUserTemp = { 
            id: Date.now(), 
            name: data.name, 
            email: data.email, 
            password: data.password, 
            avatar: `https://ui-avatars.com/api/?name=${data.name}&background=random`,
            verificationCode: verificationCode,
            progress: {} // { 'basics': 50, 'dom': 10 } - percent
        };
        
        setPendingUser(newUserTemp);
        return { success: true, message: 'Verification code sent' };
    };

    const verifyEmail = (code) => {
        if (!pendingUser) return { success: false, message: 'No pending registration' };
        
        if (pendingUser.verificationCode !== code) {
             return { success: false, message: 'Invalid verification code' };
        }

        // Save to "Database"
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        
        // Remove verification code before saving
        const { verificationCode, ...finalUser } = pendingUser;
        
        const updatedUsers = [...storedUsers, finalUser];
        localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));

        // Auto login
        // Remove password from session storage for safety
        const { password: _, ...userForSession } = finalUser;
        localStorage.setItem('user', JSON.stringify(userForSession));
        setUser(userForSession);
        setPendingUser(null);
        
        return { success: true };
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

    const updateProgress = (topicId) => {
        if (!user) return; // Only track if logged in
        
        // This is a simplified progress tracking. 
        // Ideally we'd calculate based on challenges completed vs total challenges.
        // For now, visiting/completing a topic marks it as 'completed' or increments a counter.
        // Let's implement a simple "Challenges Completed" set.
        
        // NOTE: We need to access the REAL user record to save this, not just session
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const userIndex = storedUsers.findIndex(u => u.email === user.email);
        if (userIndex === -1) return;
        
        const currentUser = storedUsers[userIndex];
        currentUser.completedChallenges = currentUser.completedChallenges || [];
        
        if (!currentUser.completedChallenges.includes(topicId)) {
            currentUser.completedChallenges.push(topicId);
            
            // Save DB
            storedUsers[userIndex] = currentUser;
            localStorage.setItem('registeredUsers', JSON.stringify(storedUsers));
            
            // Update Session
            const { password: _, ...userForSession } = currentUser;
            localStorage.setItem('user', JSON.stringify(userForSession));
            setUser(userForSession);
        }
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
        setPendingUser(null);
    };

    const value = {
        user,
        pendingUser,
        register,
        verifyEmail,
        login,
        logout,
        updateProfile,
        updateProgress,
        isAuthenticated: !!user,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
