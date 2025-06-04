import { useState } from 'react';
import { View, ActivityIndicator, StyleSheet, SafeAreaView } from 'react-native';
import { useProjects } from '../../src/hook/useProjects';
import Title from '../../src/component/Title';
import ProjectsList from '../../src/component/ProjectsList';
import Pagination from '../../src/component/Pagination';

export default function ProjectsScreen() {
    const [page, setPage] = useState(1);
    const { projects, loading, totalPages } = useProjects(page);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Title />
                {loading ? (
                    <ActivityIndicator size="large" style={styles.loader} />
                ) : (
                    <>
                        <ProjectsList projects={projects} />
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff', // couleur de fond cohérente
    },
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    loader: {
        marginTop: 20,
    },
});
