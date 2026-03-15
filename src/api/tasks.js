import axiosInstance from './axios';

export const getAllTasks = async () => {
  const response = await axiosInstance.get('/tasks');
  return response.data;
};

export const getTasksByProject = async (projectId) => {
  const response = await axiosInstance.get(`/projects/${projectId}/tasks`);
  return response.data;
};

export const createTask = async (projectId, data) => {
  const response = await axiosInstance.post(`/projects/${projectId}/tasks`, data);
  return response.data;
};

export const updateTask = async (id, data) => {
  const response = await axiosInstance.patch(`/tasks/${id}`, data);
  return response.data;
};

export const deleteTask = async (id) => {
  await axiosInstance.delete(`/tasks/${id}`);
};
