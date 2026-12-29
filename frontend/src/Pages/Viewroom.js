import './Viewroom.css';
import Adminheader from '../Common/Adminheader';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../config';

const Viewroom = () => {
    const [room, setRoom] = useState([]);

    const roomdata = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/getroom`);
            const data = await response.json();
            if (response.ok && Array.isArray(data)) {
                setRoom(data);
            }
        } catch {
            alert("Unable to load rooms");
        }
    };

    useEffect(() => {
        roomdata();
    }, []);

    const deleteroom = async (id) => {
        if (!window.confirm("Are you sure you want to delete this room?")) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/deleteroom/${id}`, {
                method: 'DELETE'
            });
            const result = await response.json();
            if (response.ok && result) {
                roomdata();
            } else {
                alert(result.message || "Failed to delete room");
            }
        } catch {
            alert("Unable to delete room");
        }
    };

    return (
        <div>
            <Adminheader />
            <div className='row m-auto viewroom-base justify-content-center'>
                {room.length > 0 ? room.map((item) => (
                    <div className='col-md-3 m-3 viewroom-main' key={item._id}>
                        <div>
                            {item.image ? (
                                <img className='room-img' src={item.image} alt={`Room ${item.rno}`} />
                            ) : (
                                <div className='room-img-placeholder'>Room {item.rno}</div>
                            )}
                        </div>
                        <table>
                            <tbody>
                                <tr>
                                    <th>Room No.</th>
                                    <th> : {item.rno}</th>
                                </tr>
                                <tr>
                                    <th>Price.</th>
                                    <th> : {item.price}</th>
                                </tr>
                                <tr>
                                    <th>Type</th>
                                    <th> : {item.type}</th>
                                </tr>
                                <tr>
                                    <th>Status</th>
                                    <th> : {item.status}</th>
                                </tr>
                            </tbody>
                        </table>
                        <Link to={"/editroom/" + item._id} className="btn btn-info">Edit</Link> |{' '}
                        <button className="btn btn-danger" onClick={() => deleteroom(item._id)}>Delete</button>
                    </div>
                )) : (
                    <div className='col-md-6 m-5 p-4 text-center bg-light rounded'>
                        <h3>No Rooms Found</h3>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Viewroom;
