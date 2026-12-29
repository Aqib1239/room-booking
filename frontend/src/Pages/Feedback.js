import './Feedback.css';
import Userheader from '../Common/Userheader';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { API_BASE_URL } from '../config';

const Feedback = () => {
    const navigate = useNavigate();
    let initialUser = null;
    try {
        initialUser = JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
        initialUser = null;
    }

    const [name, setName] = useState(initialUser?.name || "");
    const [email, setEmail] = useState(initialUser?.email || "");
    const [contact, setContact] = useState(initialUser?.contact ?? "");
    const [feedback, setFeedback] = useState("");

    const submitfeedback = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/feedback`, {
                method: 'POST',
                body: JSON.stringify({ name, email, contact, feedback }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            if (response.ok && result) {
                alert("Feedback Submitted Successfully");
                navigate('/userhome');
            } else {
                alert(result.message || "Something went wrong...");
            }
        } catch {
            alert("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <div>
            <Userheader />
            <div className='row m-auto feedback-base'>
                <div className='col-md-1'></div>
                <div className='col-md-5 feedback-main'>
                    <u><h2>Feedback</h2></u>
                    <form onSubmit={submitfeedback}>
                        <input
                            type="text"
                            placeholder='Enter your name'
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            required
                        />
                        <input
                            type="email"
                            placeholder='Enter your email'
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            required
                        />
                        <input
                            type="number"
                            placeholder='Enter your Contact Number'
                            onChange={(e) => setContact(e.target.value)}
                            value={contact}
                            required
                        />
                        <input
                            type="text"
                            placeholder='Enter your Feedback'
                            onChange={(e) => setFeedback(e.target.value)}
                            value={feedback}
                            required
                        />
                        <button type="submit">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Feedback;
