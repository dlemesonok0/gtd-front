import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import {getAccessToken, setAccessToken} from "./tokenStore.ts";
import {emitAuthFail} from "../lib/authEvents.ts";

export const api = axios.create({
    baseURL: "/api",
    withCredentials: true,
})

let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = async (): Promise<string> => {
    if (!refreshPromise) {
        refreshPromise = api.post("/Auth/refresh").then((res) => {
            const token = res.data.accessToken as string;
            setAccessToken(token);
            return token;
        }).finally(() => refreshPromise = null);
    }
    return refreshPromise;
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token) {
        config.headers = config.headers ?? {};
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
        const original = error.config as (InternalAxiosRequestConfig & {_retry?: boolean}) | undefined;
        if (!original) throw error;

        if (error.response?.status === 401) {
            original._retry = true;

            try {
                const token = await refreshAccessToken();
                if (token) {
                    original.headers = original.headers ?? {};
                    original.headers.Authorization = `Bearer ${token}`;
                    return api.request(original);
                }
            } catch {
                setAccessToken(null);
                emitAuthFail();
                throw error
            }
        }

        throw error;
    }
)