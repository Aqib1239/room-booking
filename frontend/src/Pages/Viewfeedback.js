import { useState, useEffect } from "react";
import Adminheader from "../Common/Adminheader";
import './Viewfeedback.css';
import { API_BASE_URL } from "../config";

const Viewfeedback = () => {
    const [data, setData] = useState([]);

    const feedbackdata = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/viewfeedback`);
            const result = await response.json();
            if (response.ok && Array.isArray(result)) {
                setData(result);
            }
        } catch {
            alert("Unable to load feedback");
        }
    };

    useEffect(() => {
        feedbackdata();
    }, []);

    const delfeedback = async (id) => {
        if (!window.confirm("Are you sure you want to delete this feedback?")) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/deletefeedback/${id}`, {
                method: 'DELETE'
            });
            const result = await response.json();
            if (response.ok && result) {
                feedbackdata();
            } else {
                alert(result.message || "Failed to delete feedback");
            }
        } catch {
            alert("Unable to delete feedback");
        }
    };

    return (
        <div>
            <Adminheader />
            <div className="row m-auto justify-content-center viewfeedback-base">
                <div className="col-md-10 viewfeedback-main">
                    <table className="table table-bordered">
                        <thead>
                            <tr align="center">
                                <th>S.No.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Feedback</th>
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
                                    <td>{item.feedback}</td>
                                    <td><button className="btn btn-danger btn-sm" onClick={() => delfeedback(item._id)}>Delete</button></td>
                                </tr>
                            )) : (
                                <tr align="center">
                                    <th colSpan="6">
                                        <h3>No Feedback Found</h3>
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

export default Viewfeedback;
