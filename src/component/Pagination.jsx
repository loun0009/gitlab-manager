import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <View style={styles.container}>
            <Button
                title="<"
                onPress={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                color={"#C06EFF"}
            />
            <Button
                title=">"
                onPress={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                color={"#C06EFF"}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        paddingBottom: 30,
    },
});
