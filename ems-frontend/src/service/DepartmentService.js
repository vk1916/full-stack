import axios from "axios";
import { getToken } from "./AuthService";

const DEPARTMENT_REST_API_BASE_URL = 'http://localhost:8080/api/departments';

// 🌟 Token Interceptor (Je aapne hamanaj vaat kari)
axios.interceptors.request.use(function (config) {
    const token = getToken();
    if(token){
        config.headers['Authorization'] = token;
    }
    return config;
}, function (error) {
    return Promise.reject(error);
});

// 🌟 Ahiya EXACT spelling 'getAllDepartments' hovo joiye
export const getAllDepartments = () => axios.get(DEPARTMENT_REST_API_BASE_URL);