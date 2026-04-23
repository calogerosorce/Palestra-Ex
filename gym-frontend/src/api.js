import axios from 'axios';

const API_URL = 'http://127.0.0.1:8001/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth
export const register = (data) => api.post('/register', data);
export const login = (data) => api.post('/login', data);
export const logout = () => api.post('/logout');

// Exercises
export const getExercises = () => api.get('/exercises');
export const createExercise = (data) => api.post('/exercises', data);
export const getMuscleGroups = () => api.get('/exercises/muscle-groups');

// Workouts
export const getWorkouts = () => api.get('/workouts');
export const createWorkout = (data) => api.post('/workouts', data);
export const deleteWorkout = (id) => api.delete(`/workouts/${id}`);

export default api;