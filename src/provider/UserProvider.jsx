import { createContext, useContext, useEffect, useState } from 'react';
import { getUser } from '../services/projects';
import { useAuth } from './AuthProvider';

const UserContext = createContext();

export function UserProvider({ children }) {
    const { isAuthenticated, accessToken } = useAuth();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            if (isAuthenticated && accessToken) {
                try {
                    const userInfo = await getUser(accessToken);
                    setUser(userInfo);
                } catch (error) {
                    console.error('Erreur lors de la récupération de l’utilisateur :', error);
                }
            }
        };

        fetchUser();
    }, [isAuthenticated, accessToken]);

    return (
        <UserContext.Provider value={{ user, isAuthenticated }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    return useContext(UserContext);
}
