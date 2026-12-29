import Header from "../Common/Header";
import Footer from "../Common/Footer";
import './Login.css';
import { useState } from "react";
import { useNavigate } from "react-router";
import { API_BASE_URL } from "../config";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/login`, {
                method: 'POST',
                body: JSON.stringify({ email, password }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            if (response.ok && result.email) {
                localStorage.setItem('user', JSON.stringify(result));
                navigate('/userhome');
            } else {
                alert(result.message || "Email and password do not match");
            }
        } catch {
            alert("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <div>
            <Header />
            <div className="row m-auto justify-content-center login-base">
                <div className="col-5 login-main">
                    <h2 align="center">User Login</h2>
                    <form onSubmit={login}>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            required
                        />
                        <input
                            type="password"
                            name="pswd"
                            placeholder="Enter Password"
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            required
                        />
                        <button type="submit">Login</button>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Login;
