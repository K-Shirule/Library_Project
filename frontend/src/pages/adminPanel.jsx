import { useState, useEffect } from "react";
import axios from "axios";

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:5000/admin/getUsers", { withCredentials: true });
                setUsers(response.data.users);
            } catch (err) {
                console.error("Error fetching data:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleApproval = async (userId, action) => {
        try {
            await axios.post(
                'http://localhost:5000/admin/approveUser',
                { userId, action }, // approve or deny
                { withCredentials: true }
            );
            setUsers((prevUsers) =>
                prevUsers.map((user) =>
                    user.id === userId
                        ? { ...user, approved: action === "approve" }
                        : user
                )
            );
        } catch (err) {
            console.error("Error updating user approval:", err);
        }
    };

    const handleDelete = async (userId) => {
        try {
            await axios.post('http://localhost:5000/admin/deleteUser',{userId}, { withCredentials: true });
            setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
        } catch (err) {
            console.error("Error deleting user:", err);
        }
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="max-w-screen-lg mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Panel</h1>

            <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-800">User Management</h2>
                <table className="w-full table-auto border border-gray-300 mt-4">
                    <thead>
                        <tr className="bg-gray-200">
                            <th className="px-4 py-2 border">ID</th>
                            <th className="px-4 py-2 border">First Name</th>
                            <th className="px-4 py-2 border">Last Name</th>
                            <th className="px-4 py-2 border">Email</th>
                            <th className="px-4 py-2 border">Role</th>
                            <th className="px-4 py-2 border">Approved</th>
                            <th className="px-4 py-2 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="text-center">
                                <td className="px-4 py-2 border">{user.id}</td>
                                <td className="px-4 py-2 border">{user.first_name === null ? "----" : user.first_name}</td>
                                <td className="px-4 py-2 border">{user.last_name === null ? "----" : user.last_name}</td>
                                <td className="px-4 py-2 border">{user.email === null ? "----" : user.email}</td>
                                <td className="px-4 py-2 border">{user.role}</td>
                                <td className="px-4 py-2 border">{user.approved ? "Yes" : "No"}</td>
                                <td className="px-4 py-2 border">
                                    <div className="flex justify-center gap-2">
                                        {!user.approved ? (
                                            <>
                                                <button
                                                    className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-800"
                                                    onClick={() => handleApproval(user.id, "approve")}
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-800"
                                                    onClick={() => handleApproval(user.id, "deny")}
                                                >
                                                    Deny
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                {(user.role === "Librarian" || user.role === "Admin") && user.approved && (
                                                    <button
                                                        className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-800"
                                                        onClick={() => handleDelete(user.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                )}
                                                {user.role !== "Librarian" && user.role !== "Admin" && (
                                                    <button
                                                        className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-800"
                                                        onClick={() => handleDelete(user.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPanel;
