import { useEffect, useState } from 'react';
import axios from 'axios';

const UserInfo = () => {
    const [userData, setUserData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        no_borrowed: 0,
    });
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                const response = await axios.get('http://localhost:5000/auth/myInfo', { withCredentials: true });
                setUserData(response.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch user information.');
            }
        };

        fetchUserInfo();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUserData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSave = async () => {
        try {
            await axios.put(
                'http://localhost:5000/auth/updateMyInfo',
                {
                    first_name: userData.first_name,
                    last_name: userData.last_name,
                    email: userData.email,
                },
                { withCredentials: true }
            );
        } catch (err) {
            console.log(err.response?.data?.message || 'Failed to update user information.');
        }
    };

    return (
        <div className="user-info-container max-w-screen-md mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">User Information</h1>

            {error && <div className="error-message text-red-500 mb-4">{error}</div>}

            <form className="space-y-4">
                <div>
                    <label htmlFor="firstName" className="block text-gray-700 font-semibold">
                        First Name:
                    </label>
                    <input
                        type="text"
                        id="firstName"
                        name="first_name"
                        value={userData.first_name || ''} //fallback values where ver you see '' in case null in backend
                        onChange={handleInputChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-gray-700 font-semibold">
                        Last Name:
                    </label>
                    <input
                        type="text"
                        id="lastName"
                        name="last_name"
                        value={userData.last_name || ''} 
                        onChange={handleInputChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-gray-700 font-semibold">
                        Email:
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={userData.email || ''}
                        onChange={handleInputChange}
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-semibold">
                        Number of Books Borrowed:
                    </label>
                    <p className="mt-1 block w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-md shadow-sm">
                        {userData.no_borrowed || 0}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleSave}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-800"
                >
                    Save Changes
                </button>
            </form>

        </div>
    );
};

export default UserInfo;
