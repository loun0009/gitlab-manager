import { config, discovery } from '../../config';
import axios from 'axios';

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

export async function getAccessTokenFromRefreshToken(refreshToken, config) {
    const params = new URLSearchParams();
    params.append('client_id', config.clientId);
    params.append('grant_type', 'refresh_token');
    params.append('refresh_token', refreshToken);

    try {
        const response = await axios.post(config.tokenEndpoint, params.toString(), {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        return response.data;
    } catch (error) {
        console.error('Erreur getAccessTokenFromRefreshToken:', error.response?.data || error.message);
        throw error;
    }
}
