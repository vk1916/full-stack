import axios from "axios";

const AUTH_REST_API_BASE_URL = "https://ems2-backend-vk.onrender.com/api/auth";

// Login API Call
export const loginAPICall = (usernameOrEmail, password) => 
    axios.post(AUTH_REST_API_BASE_URL + '/login', { usernameOrEmail, password });

// Token handling
export const storeToken = (token) => localStorage.setItem("token", token);
export const getToken = () => localStorage.getItem("token");

// User session handling
export const saveLoggedInUser = (username) => sessionStorage.setItem("authenticatedUser", username);
export const getLoggedInUser = () => sessionStorage.getItem("authenticatedUser");

export const logout = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.reload();
}