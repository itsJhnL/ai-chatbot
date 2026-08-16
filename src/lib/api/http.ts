import axios from "axios";

/**
 * Shared HTTP client for browser-safe, same-origin API requests.
 * Configure service-specific clients separately when they require credentials.
 */
export const http = axios.create({
  headers: { "Content-Type": "application/json" },
  timeout: 20_000,
});
