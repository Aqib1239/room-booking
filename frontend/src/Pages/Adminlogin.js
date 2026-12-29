import Header from "../Common/Header";
import Footer from "../Common/Footer";
import './Adminlogin.css';
import { useState } from "react";
import { useNavigate } from "react-router";
import { API_BASE_URL } from "../config";

const Adminlogin = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/adminlogin`, {
                method: 'POST',
                body: JSON.stringify({ username, password }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            if (response.ok && result.username) {
                localStorage.setItem('admin', JSON.stringify(result));
                navigate('/adminhome');
            } else {
                alert(result.message || "Enter valid Username and Password");
            }
        } catch {
            alert("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <div>
            <Header />
            <div className="row m-auto adminlogin-base">
                <div className="col-md-1"></div>
                <div className="col-md-5 adminlogin-main">
                    <h2 align="center">Admin Login</h2>
                    <form onSubmit={login}>
                        <input
                            type="text"
                            name="username"
                            placeholder="Write Username"
                            onChange={(e) => setUsername(e.target.value)}
                            value={username}
                            required
                        />
                        <input
                            type="password"
                            name="pswd"
                            placeholder="Write Password"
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

export default Adminlogin;
