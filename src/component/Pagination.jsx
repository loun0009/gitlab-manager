import PropTypes from 'prop-types';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

function PageButton({ title, onPress, disabled }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.button, disabled && styles.buttonDisabled]}
            disabled={disabled}
            accessibilityRole="button"
        >
            <Text style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>{title}</Text>
        </TouchableOpacity>
    );
}

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    const goPrev = () => onPageChange(Math.max(1, currentPage - 1));
    const goNext = () => onPageChange(Math.min(totalPages || 1, currentPage + 1));

    return (
        <View style={styles.container}>
            <PageButton title="‹" onPress={goPrev} disabled={currentPage === 1} />
            <Text style={styles.pageIndicator}>{currentPage} / {totalPages || 1}</Text>
            <PageButton title="›" onPress={goNext} disabled={currentPage === totalPages || (totalPages || 1) === 0} />
        </View>
    );
}

Pagination.propTypes = {
    currentPage: PropTypes.number.isRequired,
    totalPages: PropTypes.number.isRequired,
    onPageChange: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
        paddingHorizontal: 12,
        paddingBottom: 24,
    },
    button: {
        backgroundColor: '#C06EFF',
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 8,
        minWidth: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#E9D9FF',
        opacity: 0.7,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    buttonTextDisabled: {
        color: '#8a6bd6',
    },
    pageIndicator: {
        fontSize: 16,
        color: '#333',
        paddingHorizontal: 12,
    },
});
