import {
    loginApi,
    logoutApi,
    meApi,
    refreshTokenApi,
    registerApi,
    type UserDto
} from "../../features/auth/api/authApi.ts";
import {createContext, type ReactNode, useContext, useEffect, useMemo, useState} from "react";
import {onAuthFail} from "../../shared/lib/authEvents.ts";

type AuthStatus = "booting" | "authenticated" | "guest";

type AuthContextValue = {
    status: AuthStatus;
    user: UserDto | null;
    register: (email: string, password: string) => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    refreshToken: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({children}: { children: ReactNode }) => {
    const [user, setUser] = useState<UserDto | null>(null);
    const [status, setStatus] = useState<AuthStatus>("booting");

    useEffect(() => {
        return onAuthFail(() => {
            setUser(null);
            setStatus("guest");
        });
    }, []);

    useEffect(() => {
        (async () => {
            try {
                await refreshTokenApi();
                const user = await meApi();
                setUser(user);
                setStatus("authenticated");
            } catch {
                setUser(null);
                setStatus("guest");
            }
        })();
    }, []);


    const login = async (email: string, password: string) => {
        await loginApi(email, password);
        const user = await meApi();
        setUser(user);
        setStatus("authenticated");
    }

    const register = async (email: string, password: string) => {
        await registerApi(email, password);
        const user = await meApi();
        setUser(user);
        setStatus("authenticated");
    }

    const refreshToken = async () => {
        await refreshTokenApi();
        const user = await meApi();
        setUser(user);
        setStatus("authenticated");
    }

    const logout = async () => {
        await logoutApi();
        setUser(null);
        setStatus("guest");
    }

    const me = async () => {
        const res = await meApi();
        setUser(res);
        setStatus("authenticated");
    }

    const value = useMemo<AuthContextValue>(
        () => ({status, user, login, register, logout, refreshToken, me}), [status, user],
    )

    return <AuthContext.Provider value={ value }>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within a AuthProvider");
    return ctx;
};