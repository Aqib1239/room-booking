import { useState, useEffect } from "react";
import Adminheader from "../Common/Adminheader";
import './Users.css';
import { API_BASE_URL } from "../config";

const Users = () => {
    const [data, setData] = useState([]);

    const users = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/viewusers`);
            const result = await response.json();
            if (response.ok && Array.isArray(result)) {
                setData(result);
            }
        } catch {
            alert("Unable to load users");
        }
    };

    useEffect(() => {
        users();
    }, []);

    const deluser = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }
        try {
            const response = await fetch(`${API_BASE_URL}/deleteuser/${id}`, {
                method: 'DELETE'
            });
            const result = await response.json();
            if (response.ok && result) {
                users();
            } else {
                alert(result.message || "Failed to delete user");
            }
        } catch {
            alert("Unable to delete user");
        }
    };

    return (
        <div>
            <Adminheader />
            <div className="row m-auto justify-content-center users-base">
                <div className="col-md-10 users-main">
                    <table className="table table-bordered">
                        <thead>
                            <tr align="center">
                                <th>S.No.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Contact</th>
                                <th>Gender</th>
                                <th>Address</th>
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
                                    <td>{item.gender}</td>
                                    <td>{item.address}</td>
                                    <td><button className="btn btn-danger btn-sm" onClick={() => deluser(item._id)}>Delete</button></td>
                                </tr>
                            )) : (
                                <tr align="center">
                                    <td colSpan="7">
                                        <div className="user-data bg-none">No Data Found</div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Users;
