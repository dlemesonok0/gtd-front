import {useAuth} from "../../../app/providers/AuthProvider.tsx";
import {Navigate, useNavigate} from "react-router-dom";
import {useState} from "react";
import * as React from "react";


export const LoginPage = () => {
    const {user, login} = useAuth();
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const nav = useNavigate();
    const [error, setError] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);

    if (user) {
        return <Navigate to="/"/>
    }

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            await login(email, password);
            nav('/login');
        } catch {
            setError("Incorrect email or password");
        }
    }

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    }

    return (
        <div className="card">

            <form onSubmit={onSubmit} className="form">
                <h1>Welcome!</h1>
                <input type="email" placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                <div className="input-wrapper">
                    <input type={showPassword ? "text" : "password"} placeholder="password" value={password}
                           onChange={(e) => setPassword(e.target.value)}/>
                    <button
                        type="button"
                        id="toggle_password"
                        aria-label="Показать пароль"
                        onClick={toggleShowPassword}
                    >
                        👁
                    </button>
                </div>
                <div className="error">{error}</div>
                <button className="primary" type="submit">login</button>
            </form>
        </div>
    )
}