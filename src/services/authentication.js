import { config, discovery } from '../../config';

export async function getAccessToken(code, codeVerifier) {
    const tokenRequestBody = {
        client_id: config.clientId,
        grant_type: 'authorization_code',
        code,
        redirect_uri: config.redirectUri,
        code_verifier: codeVerifier,
    };

    const response = await fetch(discovery.tokenEndpoint, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(tokenRequestBody).toString(),
    });

    if (!response.ok) {
        throw new Error('Erreur lors de la récupération du jeton d’accès');
    }

    return await response.json();
}
