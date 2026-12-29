import './Viewroom.css';
import Userheader from '../Common/Userheader';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../config';

const Rooms = () => {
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

    const searchroom = async (e) => {
        const key = e.target.value.trim();
        if (key) {
            try {
                const response = await fetch(`${API_BASE_URL}/searchroom/${encodeURIComponent(key)}`);
                const result = await response.json();
                if (response.ok && Array.isArray(result)) {
                    setRoom(result);
                }
            } catch {
                alert("Unable to search rooms");
            }
        } else {
            roomdata();
        }
    };

    return (
        <div>
            <Userheader />
            <div className='row m-auto viewroom-base justify-content-center'>
                <input
                    type='search'
                    className='rooms-search'
                    placeholder='Search by room type'
                    onChange={searchroom}
                />
                <div className='w-100'></div>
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
                        {item.status === "Available" ? (
                            <Link to={"/booknow/" + item._id} className="btn btn-info">Book Now</Link>
                        ) : null}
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

export default Rooms;
