import React, { createContext, useEffect, useState } from 'react';
import app from "../services/firebase.config";
import {
    createUserWithEmailAndPassword,
    getAuth,
    GoogleAuthProvider,
    onAuthStateChanged,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from "firebase/auth";

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const AuthContext = createContext();

// ===========================
// Auth Provider
// ===========================
const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // =============================
    // ----> Write all the code and logic to share with entire project <----

    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const signInWithGoogle = () => {
        return signInWithPopup(auth, provider);
    };

    const loginUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const updateUser = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData);
    };

    const logOut = () => {
        return signOut(auth);
    };

    const resetUserPassword = (email) => {
        return sendPasswordResetEmail(auth, email);
    };

    // check user log in or not using this and update the user
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => {
            unsubscribe();
        };
    }, []);

    // =============================
    const authData = {
        user,
        setUser,
        createUser,
        logOut,
        loginUser,
        loading,
        setLoading,
        updateUser,
        signInWithGoogle,
        resetUserPassword,
    };

    return <AuthContext value={authData}>{children}</AuthContext>;

};

export default AuthProvider;