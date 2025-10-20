import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../provider/AuthProvider';

export default function Title() {
    const { logout, isAuthenticated } = useAuth();

    return (
        <View style={styles.container}>
            <View style={styles.left}>
                <Image
                    source={{ uri: 'https://about.gitlab.com/images/press/logo/png/gitlab-logo-500.png' }}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>GitLab Manager</Text>
            </View>

            {isAuthenticated && (
                <TouchableOpacity style={styles.logoutButton} onPress={logout} accessibilityRole="button">
                    <Text style={styles.logoutText}>Déconnexion</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

Title.propTypes = {};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        marginTop: 8,
        backgroundColor: '#501DAF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 10,
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        color: 'white',
        marginLeft: 12,
        fontWeight: '700',
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 6,
        backgroundColor: 'rgba(255,255,255,0.06)'
    },
    logoutButton: {
        backgroundColor: '#C06EFF',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    logoutText: {
        color: '#fff',
        fontWeight: '600',
    },
});
