import React from 'react';
import { FlatList, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProjectsList({ projects }) {
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.desc}>{item.description || 'Pas de description'}</Text>
        </TouchableOpacity>
    );

    return (
        <FlatList
            data={projects}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
        />
    );
}

const styles = StyleSheet.create({
    list: {
        padding: 10,
    },
    item: {
        padding: 15,
        borderWidth: 1,
        borderBottomColor: 'white',
        borderRadius: 20,
        marginBottom: 10,
    },
    name: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    desc: {
        color: 'black',
    },
});
