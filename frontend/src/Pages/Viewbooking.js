import { useState, useEffect } from "react";
import Adminheader from "../Common/Adminheader";
import './Viewfeedback.css';
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config";

const Viewbooking = () => {
    const [data, setData] = useState([]);

    const bookingdata = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/bookings`);
            const result = await response.json();
            if (response.ok && Array.isArray(result)) {
                setData(result);
            }
        } catch {
            alert("Unable to load bookings");
        }
    };

    useEffect(() => {
        bookingdata();
    }, []);

    const delbooking = async (id) => {
        if (!window.confirm("Are you sure?")) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/deletebooking/${id}`, {
                method: 'DELETE'
            });
            const result = await response.json();
            if (response.ok && result) {
                bookingdata();
            } else {
                alert(result.message || "Failed to delete booking");
            }
        } catch {
            alert("Unable to delete booking");
        }
    };

    const searchbooking = async (e) => {
        const key = e.target.value.trim();
        if (key) {
            try {
                const response = await fetch(`${API_BASE_URL}/searchbooking/${encodeURIComponent(key)}`);
                const result = await response.json();
                if (response.ok && Array.isArray(result)) {
                    setData(result);
                }
            } catch {
                alert("Unable to search bookings");
            }
        } else {
            bookingdata();
        }
    };

    return (
        <div>
            <Adminheader />
            <div className="row m-auto justify-content-center viewfeedback-base">
                <input
                    type="search"
                    className="viewbooking-search"
                    placeholder="Search by email or name or booking date"
                    onChange={searchbooking}
                />
                <div className="col-md-10 viewfeedback-main">
                    <table className="table table-bordered">
                        <thead>
                            <tr align="center">
                                <th>S.No.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Room No.</th>
                                <th>Price</th>
                                <th>Duration</th>
                                <th>Type</th>
                                <th>Booking Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.length > 0 ? data.map((item, index) => (
                                <tr align="center" key={item._id}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.contact}</td>
                                    <td>{item.roomno}</td>
                                    <td>{item.price}</td>
                                    <td>{item.duration} Month</td>
                                    <td>{item.type}</td>
                                    <td>{item.bookingdate}</td>
                                    <td><button type="button" className="btn btn-primary btn-sm disabled">{item.status}</button></td>
                                    <td>
                                        <Link to={"/editbooking/" + item._id} title="Edit booking"><i className="fa-regular fa-pen-to-square"></i></Link> |{' '}
                                        <button onClick={() => delbooking(item._id)} className="btn btn-danger btn-sm" title="Delete booking"><i className="fa-solid fa-trash"></i></button>
                                    </td>
                                </tr>
                            )) : (
                                <tr align="center">
                                    <th colSpan="11">
                                        <h1>No Booking Found</h1>
                                    </th>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Viewbooking;
