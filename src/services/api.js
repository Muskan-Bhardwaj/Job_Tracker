import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:5173/',
  timeout: 8000,
});

export const handleApiError = (error) => {
  if (error.response) {
    return error.response.data?.message || error.response.statusText;
  }
  return error.message || 'Network error';
};
dashboard