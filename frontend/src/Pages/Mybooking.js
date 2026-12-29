import { useState, useEffect } from "react";
import Userheader from "../Common/Userheader";
import './Viewfeedback.css';
import { API_BASE_URL } from "../config";

const Mybooking = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        let active = true;
        let user = null;
        try {
            user = JSON.parse(localStorage.getItem('user') || 'null');
        } catch {
            user = null;
        }
        if (!user || !user.email) return;

        const bookingdata = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/userbooking/${encodeURIComponent(user.email)}`);
                const result = await response.json();
                if (active && response.ok && Array.isArray(result)) {
                    setData(result);
                }
            } catch {
                if (active) alert("Unable to load bookings");
            }
        };

        bookingdata();
        return () => { active = false; };
    }, []);

    return (
        <div>
            <Userheader />
            <div className="row m-auto justify-content-center viewfeedback-base">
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
                                </tr>
                            )) : (
                                <tr align="center">
                                    <th colSpan="10">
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

export default Mybooking;
