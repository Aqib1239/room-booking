import { useState } from "react";
import Adminheader from "../Common/Adminheader";
import './Addroom.css';
import { useNavigate } from "react-router";
import { API_BASE_URL } from "../config";

const Addroom = () => {
    const navigate = useNavigate();
    const [rno, setRno] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [type, setType] = useState("");
    const [status, setStatus] = useState("");

    const convert = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setImage(reader.result);
        };
    };

    const addroom = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`${API_BASE_URL}/addroom`, {
                method: 'POST',
                body: JSON.stringify({ rno, price, image, type, status }),
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
            });
            const result = await response.json();
            if (response.ok) {
                alert("Room Added Successfully");
                setRno("");
                setPrice("");
                setImage("");
                setType("");
                setStatus("");
                navigate('/viewroom');
            } else {
                alert(result.message || "Failed to add room");
            }
        } catch {
            alert("Unable to connect to the server. Please try again.");
        }
    };

    return (
        <div>
            <Adminheader />
            <div className="row m-auto justify-content-center addroom-base">
                <div className="col-md-6 addroom-main">
                    <u><h2>Add New Room</h2></u>
                    <form onSubmit={addroom}>
                        <input
                            type="text"
                            placeholder="Enter Room Number"
                            className="addroom-input"
                            onChange={(e) => setRno(e.target.value)}
                            value={rno}
                            required
                        />
                        <input
                            type="number"
                            min="0"
                            placeholder="Enter Price"
                            className="addroom-input"
                            onChange={(e) => setPrice(e.target.value)}
                            value={price}
                            required
                        />
                        <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp"
                            className="addroom-input"
                            onChange={convert}
                        />
                        <label>Room Type-</label>
                        <select
                            className="addroom-input"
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
                            className="addroom-input"
                            onChange={(e) => setStatus(e.target.value)}
                            value={status}
                            required
                        >
                            <option value="" hidden>Select Status</option>
                            <option value="Available">Available</option>
                            <option value="Not Available">Not Available</option>
                        </select>
                        <button type="submit">Add Room</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Addroom;
