import api from './api';

const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  // Calculate the base URL (strip '/api' from VITE_API_URL)
  const baseUrl = import.meta.env.VITE_API_URL 
    ? import.meta.env.VITE_API_URL.replace('/api', '') 
    : 'http://localhost:5000';
  
  // Return the full accessible URL for the uploaded image
  return `${baseUrl}${response.data.image}`;
};

const uploadService = {
  uploadImage,
};

export default uploadService;
