import api from '../lib/axios';

export const fetchTickets = async () => {
  const response = await api.get('/tickets/');
  return response.data;
};

export const uploadIngestion = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/ingestion/upload/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
