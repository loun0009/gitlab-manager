import { useEffect } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../src/provider/AuthProvider';
import Login from "../src/component/Login";

export default function HomeScreen() {
    const router = useRouter();
    const { isAuthenticated, login } = useAuth();

    useEffect(() => {
        if (isAuthenticated) {
            router.replace('/(stack)/projects');
        }
    }, [isAuthenticated]);

    return (
        <View style={styles.container}>
            <Login />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
