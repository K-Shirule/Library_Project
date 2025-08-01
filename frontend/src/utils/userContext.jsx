import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const UserContext = createContext();

// eslint-disable-next-line react/prop-types
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkLoginStatus = async () => {
            try {
                const response = await axios.get('http://localhost:5000/auth/checkLogin', {
                    withCredentials: true,
                });
                if (response.status === 200) {
                    setUser(response.data.user);
                }
            } catch (err) {
                console.log(err.response.data.message);
                setUser(null); // clear user state if login fails
            } finally {
                setLoading(false); // set loading to false after backend call
            }
        };

        checkLoginStatus();
    }, []);

    return (
        <UserContext.Provider value={{ user, setUser, loading }}>
            {children}
        </UserContext.Provider>
    );
};
