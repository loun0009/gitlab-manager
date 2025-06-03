export const config = {
    clientId: "abcb4ce7ea8824384faf770f8a1ba57d5871d1191e1621a7532cdb534dfa7101",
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
