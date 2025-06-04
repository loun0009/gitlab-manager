import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useAuth } from '../provider/AuthProvider';

export default function Title() {
    const { logout, isAuthenticated } = useAuth();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>GitLab Manager</Text>
            {isAuthenticated && (
                <Button title="Déconnexion" onPress={logout} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 15,
        backgroundColor: 'black',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        color: 'white',
    },
});
