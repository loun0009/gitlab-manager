import { Slot } from 'expo-router';
import { AuthProvider } from '../src/provider/AuthProvider';
import { config, discovery } from '../config';

export default function RootLayout() {
    return (
        <AuthProvider config={config} discovery={discovery}>
            <Slot />
        </AuthProvider>
    );
}
