import React from 'react';
import { View, Text, StyleSheet, Linking, TouchableOpacity } from 'react-native';

export default function ProjectDetails({ project }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{project.name}</Text>
            <Text style={styles.namespace}>Namespace: {project.namespace?.full_path}</Text>
            <Text>Description: {project.description || 'Aucune description'}</Text>
            <Text>Visibilité: {project.visibility}</Text>
            <Text>Étoiles: {project.star_count}</Text>
            <Text>Forks: {project.forks_count}</Text>

            {project.web_url && (
                <TouchableOpacity onPress={() => Linking.openURL(project.web_url)}>
                    <Text style={styles.link}>Voir sur GitLab</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    namespace: {
        fontStyle: 'italic',
        marginBottom: 8,
    },
    link: {
        color: 'blue',
        marginTop: 12,
        textDecorationLine: 'underline',
    },
});
