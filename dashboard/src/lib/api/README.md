# API Client

Axios client configuration with authentication and token refresh:

- **Base client** (`client.ts`): Configured with the API base URL from environment variables, JSON headers, 15s timeout
- **Request interceptor**: Automatically attaches `Authorization: Bearer <accessToken>` header (except for `/auth/login` and `/auth/refresh`)
- **Response interceptor**: Handles 401 responses with silent token refresh
  - Single-flight refresh: if multiple requests fail with 401, only one refresh call is made
  - Queues failed requests and retries them after refresh succeeds
  - If refresh fails, clears the session and calls the unauthorized handler (set by `main.tsx`)
- **Error handling** (`errors.ts`): Extracts user-friendly Arabic messages from API error responses, handles network errors and timeouts

The client avoids circular dependencies by accessing the auth store via a global reference rather than direct imports.
