import { Link } from 'react-router-dom'; 
import logo from "../assets/image.png";

const Footer = () => {
    return (
        <footer className="bg-blue-400 text-white py-3 mt-8"> 
            <div className="max-w-screen-xl mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center space-x-3">
                    <img src={logo} alt="Logo" className="w-28 h-28 rounded-lg" /> 
                    <h1 className="text-xl font-bold">The Library</h1>
                </div>

                {/* Links */}
                <div className="space-x-6">
                    <Link to="/" className="text-lg hover:text-black">Home</Link>
                </div>
            </div>

            {/* Copyright */}
            <div className="text-center text-sm text-black mt-2">
                <p>&copy; {new Date().getFullYear()} The Library. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
