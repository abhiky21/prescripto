import axios from "axios";
import { zustand } from "../Component/Store/zustand";
import { response } from "express";

const axiosInstance = axios.create({
    baseURL: "http://localhost:5001/api/",
});

axiosInstance.interceptors.request.use(
    (config) => {
        const { token } = zustand.getState();
        config.headers.Authorization = token;
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.request.use(
    (response) => {
        return response;
    },
    (error) => {
        if (typeof error.response === 'undefined') {
            error.response = {};
        } else {
            if (typeof error.response.data === 'object') {
                if(typeof error.response.data?.message !== "undefined") {
                    error.message = error.response.data?.message;
                }
                if (error.response.status === 401) {
                    const {removeToken, setUser } = zustand.getState();
                    setUser();
                    removeToken()
                }
            }
        }
        return Promise.reject(error);
    }
);
export default axiosInstance