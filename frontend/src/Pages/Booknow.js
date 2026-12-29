import './Booknow.css';
import Userheader from '../Common/Userheader';
import { useNavigate, useParams } from 'react-router';
import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';

const Booknow = () => {
    const navigate = useNavigate();
    const params = useParams();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [contact, setContact] = useState("");
    const [roomno, setRoomno] = useState("");
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("1");
    const [type, setType] = useState("");
    const [bookingdate, setBookingdate] = useState("");
    const status = "Pending";

    useEffect(() => {
        let active = true;
        let user = null;
        try {
            user = JSON.parse(localStorage.getItem('user') || 'null');
        } catch {
            user = null;
        }
        if (!user) {
            navigate('/login');
            return;
        }

        const bookingdata = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/editroom/${params.id}`);
                const result = await response.json();
                if (!active) return;
                if (response.ok) {
                    setRoomno(result.rno || "");
                    setPrice(result.price ?? "");
                    setType(result.type || "");
                    setName(user.name || "");
                    setEmail(user.email || "");
                    setContact(user.contact ?? "");
                } else {
                    alert(result.message || "Failed to load room details");
                    navigate('/rooms');
                }
            } catch {
                if (active) alert("Unable to load room details");
            }
        };

        bookingdata();
        return () => { active = false; };
    }, [params.id, navigate]);

    const totalPrice = price === "" ? "" : Number(price) * Number(duration);

    const bookroom = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/booking`, {
                method: 'POST',
                body: JSON.stringify({
                    name,
                    email,
                    contact,
                    roomno,
                    price: totalPrice,
                    duration,
                    type,
                    bookingdate,
                    status
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const result = await response.json();
            if (response.ok) {
                alert("Booking Request Sent Successfully");
                navigate('/mybooking');
            } else {
                alert(result.message || "Failed to create booking");
            }
        } catch {
            alert("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <div>
            <Userheader />
            <div className='row m-auto justify-content-center booknow-base'>
                <div className='col-sm-5 booknow-main'>
                    <h2>Book Room</h2>
                    <form onSubmit={bookroom}>
                        <input
                            type='text'
                            className='booknow-input'
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            required
                        />
                        <input
                            type='email'
                            className='booknow-input'
                            value={email}
                            readOnly
                        />
                        <input
                            type='number'
                            className='booknow-input'
                            onChange={(e) => setContact(e.target.value)}
                            value={contact}
                            required
                        />
                        <input
                            type='text'
                            className='booknow-input'
                            value={roomno}
                            readOnly
                        />
                        <input
                            type='number'
                            className='booknow-input'
                            value={totalPrice}
                            readOnly
                        />
                        <select
                            className='booknow-input'
                            onChange={(e) => setDuration(e.target.value)}
                            value={duration}
                            required
                        >
                            <option value="1">1 Month</option>
                            <option value="3">3 Month</option>
                            <option value="6">6 Month</option>
                            <option value="12">1 Year</option>
                        </select>
                        <label className='text-light'>Booking Date : </label>
                        <input
                            type='date'
                            className='booknow-input'
                            onChange={(e) => setBookingdate(e.target.value)}
                            value={bookingdate}
                            required
                        />
                        <input
                            type='text'
                            className='booknow-input'
                            value={type}
                            readOnly
                        />
                        <button type='submit' className='btn btn-success btn-lg'>Confirm</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Booknow;
