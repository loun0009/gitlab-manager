export const config = {
    clientId: "xxxx", // Remplacez par votre client ID sur GitLab
    scopes: ["api"],
    redirectUri: "gitlabmanager://",
    usePKCE: true,
    api: "https://iut-info.univ-reims.fr/gitlab/api/v4/",
};

export const discovery = {
    authorizationEndpoint: "https://iut-info.univ-reims.fr/gitlab/oauth/authorize",
    tokenEndpoint: "https://iut-info.univ-reims.fr/gitlab/oauth/token",
    discoveryEndPoint: "https://iut-info.univ-reims.fr/gitlab/.well-known/openid-configuration",
};
