# Dashboard API Client

The shared API client is implemented in this directory. It centralizes request configuration, authentication, token refresh, and user-facing API error messages.

## Client configuration

`client.ts` creates an Axios instance using `VITE_API_BASE_URL`, JSON request headers, and a 15-second timeout.

## Authentication and token refresh

- The request interceptor attaches the current access token as a bearer token, except for login and token-refresh requests.
- On an eligible `401` response, the client attempts to refresh the session.
- Concurrent unauthorized requests share a single refresh request and wait for its result before retrying.
- If refresh fails, queued requests are rejected, the session is cleared, and the unauthorized handler registered by `main.tsx` is called.

The client accesses authentication state without importing application bootstrap code directly, avoiding a circular dependency.

## Error messages

`errors.ts` extracts messages from API responses and provides Arabic messages for network failures, timeouts, and common HTTP status codes.
