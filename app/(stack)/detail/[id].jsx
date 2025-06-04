import { useLocalSearchParams } from 'expo-router';
import {Text, ActivityIndicator, StyleSheet, View} from 'react-native';
import useProjectDetails from '../../../src/hook/useProjectDetails';
import ProjectDetails from '../../../src/component/ProjectDetails';

export default function ProjectDetailScreen() {
    const { id } = useLocalSearchParams();
    const { project, loading } = useProjectDetails(id);

    return (
        <View contentContainerStyle={styles.container}>
            {loading ? (
                <ActivityIndicator size="large" />
            ) : project ? (
                <ProjectDetails project={project} />
            ) : (
                <Text style={styles.error}>Projet introuvable.</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    error: {
        textAlign: 'center',
        marginTop: 20,
        color: 'red',
    },
});
