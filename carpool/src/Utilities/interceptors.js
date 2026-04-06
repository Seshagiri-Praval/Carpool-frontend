const { default: axios } = require("axios");
 const axios = axios.create({ baseURL: "https://localhost:7050" })
function JWTSetUP() {
    axios.interceptors.request.use((config) => {
        const token = localStorage.getItem('JWTToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`; // Add Bearer prefix
        }
        return config;
    }, (error) => Promise.reject(error))
    return axios
}
