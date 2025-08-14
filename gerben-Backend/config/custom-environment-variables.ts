export default {
  env: 'NODE_ENV',
  port: 'PORT',
  auth: {
    jwt: {
      secret: 'AUTH_JWT_SECRET',
    },
  },
  google: {
    clientId: 'GOOGLE_CLIENT_ID',
  },
  swagger: {
    enabled: 'SWAGGER_ENABLED',
  },
};
