// Socket.IO lives on the API's origin. When VITE_API_BASE_URL is relative ("/api"),
// stripping the suffix leaves an empty string, which means "this site's origin".
export const SOCKET_URL =
  (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/api\/?$/, '') ||
  window.location.origin;
