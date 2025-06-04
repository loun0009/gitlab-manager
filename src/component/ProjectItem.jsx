import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';

export default function ProjectItem({ project, onPress }) {
    return (
        <TouchableOpacity style={styles.container} onPress={() => onPress(project.id)}>
            <Text style={styles.name}>{project.name}</Text>
            <Text style={styles.description} numberOfLines={2}>{project.description || 'Pas de description'}</Text>
        </TouchableOpacity>
    );
}

ProjectItem.propTypes = {
    project: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        description: PropTypes.string,
    }).isRequired,
    onPress: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
    container: {
        padding: 12,
        borderBottomColor: '#ccc',
        borderBottomWidth: 1,
    },
    name: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    description: {
        color: '#666',
        marginTop: 4,
    },
});
