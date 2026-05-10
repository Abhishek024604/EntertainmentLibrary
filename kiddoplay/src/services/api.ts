import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/v1';

const api = axios.create({
  baseURL: API_URL,
});

export const getVideos = async (category = 'All') => {
  const response = await api.get('/videos', { params: { category } });
  return response.data;
};

export const getStorybooks = async (category = 'All') => {
  const response = await api.get('/storybooks', { params: { category } });
  return response.data;
};

export const getStorybookById = async (id: string) => {
  const response = await api.get(`/storybooks/${id}`);
  return response.data;
};

export const getCreators = async () => {
  const response = await api.get('/creators');
  return response.data;
};

export const submitApplication = async (formData: FormData) => {
  const response = await api.post('/applications', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export default api;
