import axios from 'axios';
import { logger } from '../utils/logger';

const apiService = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
});

// Add a request interceptor to log outgoing requests
apiService.interceptors.request.use(
    (config) => {
        logger.info(`[API Request] ${config.method.toUpperCase()} to ${config.url}`, config.data || '');
        return config;
    },
    (error) => {
        logger.error('[API Request Error]', error);
        return Promise.reject(error);
    }
);

// Add a response interceptor to log incoming responses
apiService.interceptors.response.use(
    (response) => {
        logger.info(`[API Response] ${response.config.method.toUpperCase()} from ${response.config.url} (Status: ${response.status})`, response.data);
        return response;
    },
    (error) => {
        logger.error(`[API Response Error] from ${error.config?.url}`, error.response?.data || error.message);
        if (error.response && [401, 403].includes(error.response.status)) {
            logger.warn('Unauthorized or Forbidden response from API, dispatching "unauthorized" event.');
            window.dispatchEvent(new CustomEvent('unauthorized'));
        }
        return Promise.reject(error);
    }
);

export default apiService;
