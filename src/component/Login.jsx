import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { useAuth } from '../provider/AuthProvider';

export default function Login() {
    const { login, isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return "Vous êtes déjà connecté";
    }

    return (
        <View style={styles.container}>
            <Button title="connect with GitLab" onPress={login} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
});
