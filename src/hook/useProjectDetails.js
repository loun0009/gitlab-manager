import { useEffect, useState } from 'react';
import { getProjectDetails } from '../services/projects';
import { useAuth } from '../provider/AuthProvider';

export default function useProjectDetails(id) {
    const { accessToken } = useAuth();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!id || !accessToken) return;

        setLoading(true);
        getProjectDetails(accessToken, id)
            .then(setProject)
            .catch(setError)
            .finally(() => setLoading(false));
    }, [id, accessToken]);

    return { project, loading, error };
}
