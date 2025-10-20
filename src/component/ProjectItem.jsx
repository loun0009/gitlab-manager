import { useRouter } from 'expo-router';
import PropTypes from 'prop-types';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProjectItem({ project }) {
    const router = useRouter();

    const goToDetails = () => {
        router.push(`/detail/${project.id}`);
    };

    return (
        <Pressable onPress={goToDetails} style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}>
            <View style={styles.card}>
                <Text style={styles.name}>{project.name}</Text>
                <Text style={styles.description} numberOfLines={2}>
                    {project.description || 'Pas de description'}
                </Text>
            </View>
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
    wrapper: {
        marginVertical: 8,
        marginHorizontal: 12,
        borderRadius: 12,
        overflow: 'visible',
    },
    pressed: {
        opacity: 0.9,
        transform: [{ translateY: 1 }],
    },
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        // shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        // elevation for Android
        elevation: 3,
        borderWidth: 1,
        borderColor: '#f0f0f0',
    },
    name: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111',
        marginBottom: 6,
    },
    description: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
});
