import { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useProjects } from '../../src/hook/useProjects';
import Title from '../../src/component/Title';
import ProjectsList from '../../src/component/ProjectsList';
import Pagination from '../../src/component/Pagination';

export default function ProjectsScreen() {
    const [page, setPage] = useState(1);
    const { projects, loading, totalPages } = useProjects(page);

    return (
        <View style={styles.container}>
            <Title />
            {loading ? (
                <ActivityIndicator size="large" />
            ) : (
                <>
                    <ProjectsList projects={projects} />
                    <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
});
