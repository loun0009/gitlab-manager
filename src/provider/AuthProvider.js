import React, { createContext, useContext, useEffect, useState } from 'react';
import * as AuthSession from 'expo-auth-session';
import { config, discovery } from '../../config';
import { getAccessToken } from '../services/authentication';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const [request, response, promptAsync] = AuthSession.useAuthRequest(
        {
            clientId: config.clientId,
            scopes: config.scopes,
            redirectUri: config.redirectUri,
            usePKCE: true,
        },
        discovery
    );

    // Déclenche l'échange du code contre le jeton d'accès
    useEffect(() => {
        const fetchToken = async () => {
            if (response?.type === 'success') {
                const { code } = response.params;

                try {
                    const tokenData = await getAccessToken(code, request.codeVerifier);
                    setAccessToken(tokenData.access_token);
                    setIsAuthenticated(true);
                } catch (error) {
                    console.error('Erreur récupération access token :', error);
                }
            }
        };

        fetchToken();
    }, [response]);

    const login = () => {
        promptAsync();
    };

    const logout = () => {
        setAccessToken(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ login, logout, isAuthenticated, accessToken }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
