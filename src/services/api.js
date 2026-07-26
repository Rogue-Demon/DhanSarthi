import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL;

if (!baseURL) {
  throw new Error('VITE_API_URL is not configured. Add it to the frontend .env file.');
}

export const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
});

api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
);

const createApiError = (error) => {
  const status = error.response?.status;
  const serverMessage = error.response?.data?.message;
  const messages = {
    401: 'Your session has expired. Please log in again.',
    403: 'You do not have permission to perform this action.',
    404: 'The requested service could not be found.',
    500: 'The server encountered an error. Please try again shortly.',
  };
  const message = serverMessage || messages[status] || (error.request
    ? 'Unable to reach the server. Check your connection and try again.'
    : 'Something unexpected happened. Please try again.');

  const apiError = new Error(message);
  apiError.status = status;
  apiError.errors = error.response?.data?.errors || [];
  return apiError;
};

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(createApiError(error)),
);
