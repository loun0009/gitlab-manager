import { useEffect, useState } from 'react';
import { getProjects } from '../services/projects';
import { useAuth } from '../provider/AuthProvider';

export function useProjects(page = 1) {
    const { accessToken } = useAuth();
    const [projects, setProjects] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!accessToken) {
            setProjects([]);
            return;
        }

        const fetchProjects = async () => {
            setLoading(true);
            try {
                const { projects: data, totalPages: total } = await getProjects(accessToken, page);
                setProjects(data);
                setTotalPages(total);
            } catch (error) {
                console.error('Erreur lors de la récupération des projets:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, [accessToken, page]);

    return { projects, totalPages, loading };
}
