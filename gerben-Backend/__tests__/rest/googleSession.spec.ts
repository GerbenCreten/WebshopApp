// filepath: __tests__/rest/googleSession.spec.ts
import withServer from '../helpers/withServer';
import type supertest from 'supertest';

// Mock google-auth-library to control verifyIdToken behavior
jest.mock('google-auth-library', () => {
  return {
    OAuth2Client: jest.fn().mockImplementation(() => ({
      verifyIdToken: jest.fn(({ idToken }: { idToken: string }) => {
        const mapping: Record<string, string> = {
          'token-existing': 'test.user@hogent.be',
          'token-new': 'new.user@example.com',
        };
        const email = mapping[idToken];
        if (!email) {
          return Promise.resolve({ getPayload: () => ({}) });
        }
        return Promise.resolve({
          getPayload: () => ({ email, email_verified: true, name: 'Google User' }),
        });
      }),
    })),
  };
});

describe('POST /api/sessions/google', () => {
  let request: supertest.Agent;
  withServer((s) => (request = s));

  it('returns JWT for existing user', async () => {
    const res = await request
      .post('/api/sessions/google')
      .send({ idToken: 'token-existing' })
      .expect(200);

    expect(res.body).toHaveProperty('token');
    expect(typeof res.body.token).toBe('string');
  });

  it('returns 409 and requiredFields when profile is missing for a new user', async () => {
    const res = await request
      .post('/api/sessions/google')
      .send({ idToken: 'token-new' })
      .expect(409);

    expect(res.body).toHaveProperty('code');
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('details');
    expect(res.body.details).toHaveProperty('requiredFields');
    expect(Array.isArray(res.body.details.requiredFields)).toBe(true);
    expect(res.body.details.requiredFields).toEqual(
      expect.arrayContaining(['name', 'straat', 'huisnummer', 'postcode', 'stad', 'land']),
    );
  });
});
