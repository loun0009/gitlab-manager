import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { useRouter } from 'expo-router';

export default function ProjectItem({ project }) {
    const router = useRouter();

    const goToDetails = () => {
        router.push(`/detail/${project.id}`);
    };

    return (
        <Pressable onPress={goToDetails} style={styles.item}>
            <Text style={styles.name}>{project.name}</Text>
            <Text style={styles.description} numberOfLines={2}>
                {project.description || 'Pas de description'}
            </Text>
        </Pressable>
    );
}

ProjectItem.propTypes = {
    project: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        description: PropTypes.string,
    }).isRequired,
};

const styles = StyleSheet.create({
    item: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 14,
        color: '#666',
    },
});
