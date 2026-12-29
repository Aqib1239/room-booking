import './Editroom.css';
import Adminheader from '../Common/Adminheader';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';

const Editbooking = () => {
    const navigate = useNavigate();
    const params = useParams();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [contact, setContact] = useState("");
    const [roomno, setRoomno] = useState("");
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("");
    const [type, setType] = useState("");
    const [bookingdate, setBookingdate] = useState("");
    const [status, setStatus] = useState("Pending");

    useEffect(() => {
        let active = true;
        const editBooking = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/editbooking/${params.id}`);
                const result = await response.json();
                if (!active) return;
                if (response.ok) {
                    setName(result.name || "");
                    setEmail(result.email || "");
                    setContact(result.contact ?? "");
                    setRoomno(result.roomno || "");
                    setPrice(result.price ?? "");
                    setDuration(result.duration || "");
                    setType(result.type || "");
                    setBookingdate(result.bookingdate || "");
                    setStatus(result.status || "Pending");
                } else {
                    alert(result.message || "Failed to load booking");
                    navigate('/viewbooking');
                }
            } catch {
                if (active) alert("Unable to load booking details");
            }
        };

        editBooking();
        return () => { active = false; };
    }, [params.id, navigate]);

    const updatebooking = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/updatebooking/${params.id}`, {
                method: 'PUT',
                body: JSON.stringify({ name, email, contact, roomno, price, duration, type, bookingdate, status }),
                headers: {
                    'Content-Type': 'application/json'
                },
            });
            const result = await response.json();
            if (response.ok) {
                alert("Status Updated Successfully");
                navigate('/viewbooking');
            } else {
                alert(result.message || "Failed to update booking");
            }
        } catch {
            alert("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <div>
            <Adminheader />
            <div className='row m-auto justify-content-center editroom-base'>
                <div className='col-md-5 editroom-main'>
                    <form onSubmit={updatebooking}>
                        <input type='text' className='editroom-input' value={name} readOnly />
                        <input type='text' className='editroom-input' value={email} readOnly />
                        <input type='text' className='editroom-input' value={contact} readOnly />
                        <input type='text' className='editroom-input' value={roomno} readOnly />
                        <input type='number' className='editroom-input' value={price} readOnly />
                        <input type='text' className='editroom-input' value={duration} readOnly />
                        <input type='text' className='editroom-input' value={type} readOnly />
                        <input type='date' className='editroom-input' value={bookingdate} readOnly />
                        <label>Current Status - {status}</label>
                        <select className="editroom-input" onChange={(e) => setStatus(e.target.value)} value={status}>
                            <option value="Pending">Pending</option>
                            <option value="Confirm">Confirm</option>
                            <option value="Canceled">Cancel</option>
                        </select>
                        <button type="submit" className='btn btn-primary'>Update Status</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Editbooking;
