import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useAuth } from '../provider/AuthProvider';

export default function Login() {
    const { login, isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return (
            <View style={styles.container}>
                <Text style={styles.message}>Vous êtes déjà connecté</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Image
                    source={{ uri: 'https://about.gitlab.com/images/press/logo/png/gitlab-logo-500.png' }}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>GitLab Manager</Text>
                <Text style={styles.subtitle}>Gérez vos projets GitLab sur votre mobile</Text>
            </View>

            <TouchableOpacity
                style={styles.loginButton}
                onPress={login}
                activeOpacity={0.8}
            >
                <Text style={styles.loginButtonText}>Connecte toi avec GitLab</Text>
            </TouchableOpacity>

            <Text style={styles.securityNote}>
                Authentification sécurisée avec le flux OAuth PKCE
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#FFFFFF',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 48,
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#292961',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 8,
    },
    loginButton: {
        backgroundColor: '#FC6D26',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 8,
        marginBottom: 16,
        width: '100%',
        alignItems: 'center',
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    securityNote: {
        fontSize: 12,
        color: '#999',
        textAlign: 'center',
    },
});

