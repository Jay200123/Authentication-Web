import axios from "axios";
import { headers } from "./headers"; // Import headers configuration
import { useStore } from "@state";

/**
 * @description This file sets up the API client using Axios.
 * Axios is a promise-based HTTP client for the browser and Node.js.
 * It is used to make HTTP requests to the server.
 * The API client is configured with a base URL and default headers.
 */
export const api = axios.create({
  baseURL: "http://localhost:4001/api/v1", // Set your base URL here
  headers: headers, // Set default headers for the API client
});

/**
 * @description This interceptor is used to add the Authorization header to every request.
 * It checks for a token in localStorage and adds it to the request headers if it exists.
 * This is useful for authenticated requests where the server requires a token for access.
 */
api.interceptors.request.use((config) => {
  // Check if the token exists in the store
  const token = useStore.getState().auth.token; // Get the token from the store

  /**
   * If the token exists, add it to the Authorization header
   * This is typically used for authenticated requests where the server requires a token for access
   */
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }

  /**
   * Return the modified config object
   * This config object will be used by Axios to make the request
   */
  return config;
});
