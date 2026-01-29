import {api} from "../../../shared/api/httpClient.ts";
import {setAccessToken} from "../../../shared/api/tokenStore.ts";

export type UserDto = {
    id: string;
    email: string;
}

export const registerApi = async (email: string, password: string) => {
    const res = await api.post("/Auth/register", {email, password});
    setAccessToken(res.data.accessToken as string);
}

export const loginApi = async (email: string, password: string) => {
    const res = await api.post('/Auth/login', {email, password});
    setAccessToken(res.data.accessToken as string);
}

export const logoutApi = async () => {
    await api.post("/auth/logoutApi", {});
    setAccessToken(null);
}

export const refreshTokenApi = async () => {
    const res = await api.post("/Auth/refresh");
    setAccessToken(res.data.accessToken as string);
}

export const meApi = async () => {
    const res = await api.get("/Auth/me");
    return res.data as UserDto | null;
}

