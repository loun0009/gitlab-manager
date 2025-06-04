import React, { createContext, useContext, useEffect, useState } from 'react';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { config, discovery } from '../../config';
import { getAccessToken } from '../services/authentication';

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [accessToken, setAccessToken] = useState(null);

    const [request, response, promptAsync] = AuthSession.useAuthRequest(config, discovery);

    const login = () => {
        promptAsync();
    };

    const logout = () => {
        setAccessToken(null);
    };

    useEffect(() => {
        const fetchToken = async () => {
            if (response?.type === 'success') {
                const { code } = response.params;

                try {
                    const tokenResponse = await getAccessToken(code, request.codeVerifier);
                    setAccessToken(tokenResponse.access_token);
                } catch (error) {
                    console.error('Erreur récupération access token :', error);
                }
            }
        };

        fetchToken();
    }, [response]);

    const isAuthenticated = !!accessToken;

    return (
        <AuthContext.Provider
            value={{ login, logout, accessToken, isAuthenticated }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
