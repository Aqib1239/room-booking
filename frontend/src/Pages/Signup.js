import './Signup.css';
import { useState } from 'react';
import Header from '../Common/Header';
import { useNavigate } from 'react-router';
import { API_BASE_URL } from '../config';

const Signup = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [contact, setContact] = useState("");
    const [gender, setGender] = useState("");
    const [password, setPassword] = useState("");
    const [address, setAddress] = useState("");

    const register = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/signup`, {
                method: 'POST',
                body: JSON.stringify({ name, email, contact, gender, password, address }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            if (response.ok) {
                alert("Signup Successful");
                navigate('/login');
            } else {
                alert(result.message || "Something went wrong...");
            }
        } catch {
            alert("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <>
            <Header />
            <form onSubmit={register}>
                <div className='row m-auto justify-content-center signup-main'>
                    <div className='col-md-6 signup-body'>
                        <h1 align="center">User Registration</h1>
                        <input
                            type="text"
                            placeholder='Enter your full Name'
                            className='signup-input'
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            required
                        />
                        <input
                            type="email"
                            placeholder='Enter your Email'
                            className='signup-input'
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            required
                        />
                        <input
                            type="number"
                            placeholder='Enter your Contact'
                            className='signup-input signup-contact'
                            onChange={(e) => setContact(e.target.value)}
                            value={contact}
                            required
                        />
                        <select
                            className='signup-input'
                            onChange={(e) => setGender(e.target.value)}
                            value={gender}
                            required
                        >
                            <option value="" hidden>Select your Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                        <input
                            type="password"
                            placeholder='Enter your Password'
                            className='signup-input'
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            required
                        />
                        <input
                            type="text"
                            placeholder='Enter your Address'
                            className='signup-input'
                            onChange={(e) => setAddress(e.target.value)}
                            value={address}
                            required
                        />
                        <button className='signup-button' type='submit'>Signup</button>
                    </div>
                </div>
            </form>
        </>
    );
};

export default Signup;
