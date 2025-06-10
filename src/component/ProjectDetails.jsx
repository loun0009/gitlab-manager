import React from 'react';
import {Text, StyleSheet, SafeAreaView} from 'react-native';

export default function ProjectDetails({ project }) {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>{project.name}</Text>
            <Text style={styles.namespace}>Namespace: {project.namespace?.full_path}</Text>
            <Text>Description: {project.description || 'Aucune description'}</Text>
            <Text>Visibilité: {project.visibility}</Text>
            <Text>⭐ Étoiles: {project.star_count}</Text>
            <Text>🍴 Forks: {project.forks_count}</Text>

            {/*ajout d'un bouton de redirection sur la page du projet gitlab*/}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: "auto",
        textAlign: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#333',
    },
    namespace: {
        fontSize: 14,
        fontStyle: 'italic',
        color: '#666',
        marginBottom: 12
    },
    link: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#333',
    },
});
