import axios from "axios";

const API_URL = 'http://localhost:5001/api/auth';   //server port = 5001 NOT 5000

export const registerUser = async (userData) => {
    return axios.post(`${API_URL}/register`, userData);
};

export const loginUser = async (loginData) => {
    return axios.post(`${API_URL}/login`, loginData);
};