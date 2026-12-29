import './Editroom.css';
import Adminheader from '../Common/Adminheader';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';

const Editroom = () => {
    const navigate = useNavigate();
    const params = useParams();
    const [rno, setRno] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [type, setType] = useState("");
    const [status, setStatus] = useState("");

    useEffect(() => {
        let active = true;
        const loadRoom = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/editroom/${params.id}`);
                const result = await response.json();
                if (!active) return;
                if (response.ok) {
                    setRno(result.rno || "");
                    setPrice(result.price ?? "");
                    setType(result.type || "");
                    setStatus(result.status || "");
                    setImage(result.image || "");
                } else {
                    alert(result.message || "Failed to load room");
                    navigate('/viewroom');
                }
            } catch {
                if (active) alert("Unable to load room details");
            }
        };
        loadRoom();
        return () => { active = false; };
    }, [params.id, navigate]);

    const convert = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setImage(reader.result);
        };
    };

    const updateroom = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/updateroom/${params.id}`, {
                method: 'PUT',
                body: JSON.stringify({ rno, price, image, type, status }),
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
            });
            const result = await response.json();
            if (response.ok) {
                alert("Room Updated Successfully");
                navigate('/viewroom');
            } else {
                alert(result.message || "Failed to update room");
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
                    <form onSubmit={updateroom}>
                        <input
                            type='text'
                            className='editroom-input'
                            onChange={(e) => setRno(e.target.value)}
                            value={rno}
                            required
                        />
                        <input
                            type='number'
                            min="0"
                            className='editroom-input'
                            onChange={(e) => setPrice(e.target.value)}
                            value={price}
                            required
                        />
                        {image ? <img src={image} alt={`Room ${rno}`} height={100} width={350} /> : null}
                        <input
                            type='file'
                            accept='.jpg,.jpeg,.png,.webp'
                            onChange={convert}
                            className='editroom-input'
                        />
                        <label>Room Type-</label>
                        <select
                            className="editroom-input"
                            onChange={(e) => setType(e.target.value)}
                            value={type}
                            required
                        >
                            <option value="" hidden>Select Room Type</option>
                            <option value="1 Person">1 Person</option>
                            <option value="2 Person">2 Person</option>
                            <option value="3 Person">3 Person</option>
                            <option value="4 Person">4 Person</option>
                        </select>
                        <label>Room Status-</label>
                        <select
                            className="editroom-input"
                            onChange={(e) => setStatus(e.target.value)}
                            value={status}
                            required
                        >
                            <option value="" hidden>Select Status</option>
                            <option value="Available">Available</option>
                            <option value="Not Available">Not Available</option>
                        </select>
                        <button type="submit" className='btn btn-primary'>Update Room</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Editroom;
