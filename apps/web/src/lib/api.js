import axios from 'axios';
import { toast } from 'react-hot-toast';

/**
 * ByLian Gadget - Resilient API Client
 * Senior Grade: Error Management & Auto-Retry Logic
 */

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001/api/v1',
  withCredentials: true, // For HttpOnly Cookies
  timeout: 15000,
});

// 1. AUTO-RETRY LOGIC (Algorithm: Linear Backoff)
const MAX_RETRIES = 3;
apiClient.interceptors.response.use(null, async (error) => {
  const { config, response } = error;
  
  if (!config || !config.retry) config.retry = 0;

  // Only retry on network errors or 5xx server errors
  const shouldRetry = !response || (response.status >= 500 && response.status <= 599);

  if (shouldRetry && config.retry < MAX_RETRIES) {
    config.retry += 1;
    const backoff = config.retry * 2000;
    
    console.warn(`🔄 API Error: ${error.message}. Mencoba kembali (${config.retry}/${MAX_RETRIES}) dalam ${backoff}ms...`);
    
    await new Promise(resolve => setTimeout(resolve, backoff));
    return apiClient(config);
  }

  return Promise.reject(error);
});

// 2. AUTH REFRESH ROTATION
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await apiClient.post('/auth/refresh-token');
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Redirection logic to login if refresh fails
        window.location.href = '/login?expired=true';
        return Promise.reject(refreshError);
      }
    }

    // 3. CENTRALIZED INDONESIAN ERROR HANDLING
    const message = error.response?.data?.message || 'Terjadi kesalahan sistem, silakan coba lagi nanti.';
    if (typeof window !== 'undefined') {
        toast.error(message, { id: 'api-error' });
    }

    return Promise.reject(error);
  }
);

export default apiClient;
