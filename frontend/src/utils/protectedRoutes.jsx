import PropTypes from 'prop-types';
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

function ProtectedRoute({ children, required_role }) {
    const [userRole, setUserRole] = useState(null);

    useEffect(() => {
        const checkRole = async () => {
            try {
                const response = await axios.get('http://localhost:5000/auth/myInfo', { withCredentials: true });
                setUserRole(response.data.role);
            } catch (err) {
                console.error("Error fetching role:", err);
            }
        };

        checkRole();
    }, []);

    if (userRole === null) {
        return null;
    }

    //to ensure no frontend access for unauthorized roles
    if (required_role && userRole !== required_role) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
}


ProtectedRoute.propTypes = {
    children: PropTypes.node.isRequired,
    required_role: PropTypes.string.isRequired
};

export default ProtectedRoute;
