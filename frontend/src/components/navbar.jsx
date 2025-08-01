import { Link, useNavigate } from 'react-router-dom';
import { GoHome, GoSearch } from 'react-icons/go';
import { LuUser } from "react-icons/lu";
import avatarIcon from "../assets/avatar.png";
import { useState, useContext } from 'react';
import { UserContext } from '../utils/userContext';
import axios from 'axios';

const dropdownOptions = [
    { name: "My Books", href: "/myBooks" },
    { name: "Personal Information", href: "/myInfo" },
];

const Navbar = () => {
    const [Dropdown, setDropdown] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { user, setUser } = useContext(UserContext); 
    const navigateTo = useNavigate();
    
    const handleSearch = (e) => {
        e.preventDefault();
        navigateTo(`/books?search=${searchQuery}`);
    };

    const handleLogout = async () => {
        try {
            await axios.get("http://localhost:5000/auth/logout", { withCredentials: true });
            setUser(null); 
            navigateTo('/login'); 
        } catch (err) {
            console.error("Error logging out:", err);
        }
    };

    return (
        <header className="max-w-screen-2xl mx-auto px-4 py-6">
            <nav className="flex items-center justify-between">
                {/* Left */}
                <div className='flex items-center md:gap-80 gap-40'>
                    <Link to="/"> <GoHome className="size-7" /> </Link>

                    <div className='relative sm:w-80 w-40 space-x-2'>
                        <GoSearch className='absolute inline-block left-4 inset-y-2' />
                        <form onSubmit={handleSearch} className="w-full">
                            <input
                                type='text'
                                placeholder='Search for a Book'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className='bg-[#EAEEEE] rounded w-full py-1 focus:outline-none md:px-8 px-8'
                            />
                        </form>
                    </div>
                </div>

                {/* Right */}
                <div className='relative flex items-center md:space-x-10 space-x-6'>
                    <div>
                        {user ? (
                            <>
                                <button onClick={() => setDropdown(!Dropdown)}>
                                    <img
                                        src={avatarIcon}
                                        alt="User Avatar"
                                        className='w-10 h-10 rounded-full hover:ring-4 ring-orange-500'
                                    />
                                </button>
                                {/* Dropdown */}
                                {Dropdown && (
                                    <div className='absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-40'>
                                        <ul className='py-2'>
                                            {dropdownOptions.map((item) => (
                                                <li key={item.name} onClick={() => setDropdown(false)}>
                                                    <Link
                                                        to={item.href}
                                                        className='block px-4 py-2 text-sm hover:bg-myBlue'
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                            {/* Logout Button */}
                                            <li>
                                                <button
                                                    onClick={handleLogout}
                                                    className=' flex w-full block px-4 py-2 text-sm text-red-500 hover:bg-myBlue'
                                                >
                                                    Logout
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </>
                        ) : (
                            <Link to='/login'>
                                <LuUser className='size-7' />
                            </Link>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
