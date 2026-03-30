import axios from "axios";
import { getToken } from "./AuthService"; // AuthService se getToken import karein

const REST_API_BASE_URL = 'https://ems2-backend-vk.onrender.com/api/employees';

// 🌟 Ye Interceptor har API call se pehle Token add kar dega
axios.interceptors.request.use(function (config) {
    const token = getToken();
    if(token){
        config.headers['Authorization'] = token;
    }
    return config;
}, function (error) {
    return Promise.reject(error);
});

// Niche aapke purane API calls waise hi rahenge, jaise:
export const listEmployees = () => axios.get(REST_API_BASE_URL);
export const createEmployee = (employee) => axios.post(REST_API_BASE_URL, employee);
export const getEmployee = (employeeId) => axios.get(REST_API_BASE_URL + '/' + employeeId);
export const updateEmployee = (employeeId, employee) => axios.put(REST_API_BASE_URL + '/' + employeeId, employee);
export const deleteEmployee = (employeeId) => axios.delete(REST_API_BASE_URL + '/' + employeeId);