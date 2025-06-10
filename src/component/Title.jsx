import React from 'react';
import { View, Text, Button, StyleSheet,Image } from 'react-native';
import { useAuth } from '../provider/AuthProvider';

export default function Title() {
    const { logout, isAuthenticated } = useAuth();

    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://about.gitlab.com/images/press/logo/png/gitlab-logo-500.png' }}
                style={styles.logo}
                resizeMode="contain"
            />
            <Text style={styles.title}>GitLab Manager</Text>
            {isAuthenticated && (
                <Button title="Déconnexion" onPress={logout} color={"#C06EFF"} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        marginTop: 10,
        backgroundColor: '#501DAF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 8,
    },
    title: {
        fontSize: 20,
        color: 'white',
    },
    button: {
        backgroundColor: 'white',
    },
    logo: {
        width: 50,
        height: 50,
    }
});
