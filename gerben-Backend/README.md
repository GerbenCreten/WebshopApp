# Backend README

## Google Sign-In

- Install dependency (already in package.json): google-auth-library
- Env var required:
  - GOOGLE_CLIENT_ID=your-google-oauth-client-id.apps.googleusercontent.com
- Endpoint:
  - POST /api/sessions/google with body { idToken }
- Behavior:
  - Verifies the Google ID token, upserts a user by email when not found, and returns a JWT compatible with the rest of the API.
