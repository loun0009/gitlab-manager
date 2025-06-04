export async function getUser(accessToken) {
    const response = await fetch('https://iut-info.univ-reims.fr/gitlab/api/v4/user', {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    if (!response.ok) {
        throw new Error('Erreur lors de la récupération de l’utilisateur');
    }

    return response.json();
}

export async function getProjects(accessToken, page = 1, perPage = 10) {
    const response = await fetch(
        `https://iut-info.univ-reims.fr/gitlab/api/v4/projects?membership=true&page=${page}&per_page=${perPage}`,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des projets');
    }

    const projects = await response.json();

    const totalPages = parseInt(response.headers.get('X-Total-Pages')) || 1;

    return { projects, totalPages };
}

export async function getProjectDetails(accessToken, id) {
    const response = await fetch(
        `https://iut-info.univ-reims.fr/gitlab/api/v4/projects/${id}`,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error('Erreur lors de la récupération des détails du projet');
    }

    return await response.json();
}



