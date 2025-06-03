import { Slot, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useAuth } from '../../src/provider/AuthProvider';
import { UserProvider } from '../../src/provider/UserProvider';

export default function StackLayout() {
    const router = useRouter();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        if (!isAuthenticated) {
            router.replace('/');
        }
    }, [isAuthenticated]);

    if (!isAuthenticated) {
        return null;
    }

    return (
        <UserProvider>
            <Slot />
        </UserProvider>
    );
}
