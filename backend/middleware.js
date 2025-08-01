const jwt = require('jsonwebtoken');
require('dotenv').config();
const RolePermission = require('./models/RBAC');


//make sure user is logged in/ has valid token
const verifyToken = (req, res, next) => {
    const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];;

    if (!token) {
        return res.status(401).json({ message: 'Please Login' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        req.user = decoded; 
        next();
    } catch (error) {
        //console.error('Token verification failed:', error);
        return res.status(403).json({ message: 'Forbidden: Invalid token' });
    }
};

//check if user has permission to perform the action on the provided resource by querying RBAC table
const checkPermission = async (role, resource, action) => {
    const permission = await RolePermission.findOne({
        where: {
            role,
            resource,
            permission: action,
        },
    });

    return !!permission; 
};

//calls on the check function - more modularity
const verifyPermission = (resource, action) => async (req, res, next) => {
    const userRole = req.user.role;

    const hasPermission = await checkPermission(userRole, resource, action);
    if (!hasPermission) {
        return res.status(403).json({ message: 'Access Denied' });
    }
    next();
};


module.exports = {verifyToken, verifyPermission};
