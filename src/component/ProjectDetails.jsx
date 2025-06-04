import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ProjectDetails({ project }) {
    if (!project) return null;

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{project.name}</Text>
            <Text style={styles.text}>Description : {project.description || 'Aucune'}</Text>
            <Text style={styles.text}>Last activity : {project.last_activity_at}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    subtitle: {
        marginVertical: 4,
        fontSize: 16,
    },
    text: {
        marginTop: 6,
        fontSize: 14,
    },
});
