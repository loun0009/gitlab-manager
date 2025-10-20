import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../provider/AuthProvider';

export default function Login() {
    const { login, isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return (
            <View style={styles.container}>
                <View style={styles.card}>
                    <Text style={styles.message}>Vous êtes déjà connecté</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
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
                    activeOpacity={0.85}
                    accessibilityRole="button"
                    accessibilityLabel="Se connecter avec GitLab"
                >
                    <Text style={styles.loginButtonText}>Se connecter avec GitLab</Text>
                </TouchableOpacity>

                <Text style={styles.securityNote}>
                    Authentification sécurisée avec le flux OAuth PKCE
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#F6F7FB',
    },
    card: {
        width: '100%',
        maxWidth: 520,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        // shadow (iOS)
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        // elevation (Android)
        elevation: 4,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    logo: {
        width: 96,
        height: 96,
        marginBottom: 12,
        borderRadius: 10,
        backgroundColor: 'rgba(0,0,0,0.03)'
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#292961',
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 12,
    },
    loginButton: {
        backgroundColor: '#C06EFF',
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 10,
        marginBottom: 12,
        width: '100%',
        alignItems: 'center',
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    securityNote: {
        fontSize: 12,
        color: '#999',
        textAlign: 'center',
    },
    message: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
    },
});

