export default {
  port: 9000,
  log: {
    level:'silly',
    disabled: false,
  },  
  cors: {
    origins: ['http://localhost:5173'], 
    maxAge: 3 * 60 * 60, 
  },
  auth: {
    maxDelay: 5000, // ms
    jwt: {
      audience: 'gerben.hogent.be',
      issuer: 'gerben.hogent.be',
      expirationInterval: 60 * 60 * 24 * 7, // s (1 week)
      secret:
        'eenveeltemoeilijksecretdatniemandooitzalradenandersisdesitegehacked',
    },
    argon: {
      hashLength: 32,
      timeCost: 6,
      memoryCost: 2 ** 17,
    },
  },
  google: {
    clientId: '', // optionally set via env GOOGLE_CLIENT_ID
  },
  swagger: {
    enabled: false,
  },
};
