import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react';
import { UserContext } from '../utils/userContext';

const Login = () => {
    const navigateTo = useNavigate();
    const {setUser, user} = useContext(UserContext);
    useEffect(() => {
         user? navigateTo("/"): null;
    })

    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");

    const handleLogin = async (ev) => {
        ev.preventDefault();
        axios.defaults.withCredentials = true;
    
        try {
            const response = await axios.post("http://localhost:5000/auth/login", {
                username,
                password
            });
            setUser(response.data.user_object);
            navigateTo("/");
            
        } 
        catch (error) {
            alert("Login failed: " + error.response.data.message);
        }
      };

    return (
        <div className='h-[calc(100vh-150px)] flex justify-center items-center'>
            <div className='w-full max-w-sm max-auto bg-slate-100 shadow-md border rounded px-8 pt-6 pb-8 mb-4'>
                <h2 className='text-x1 font-semibold mb-4'>Login</h2>

                <form onSubmit={handleLogin}>
                    <div className='mb-4'>
                        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='username'>Username</label>
                        <input value = {username} onChange = {(ev) => setUsername(ev.target.value)} type='text' name='username' id='username' placeholder='username' className='shadow border rounded w-full py-2 px-3 appearance-none focus:outline-none leading-tight focus:shadow' required></input>
                    </div>

                    <div className='mb-4'>
                        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>Password</label>
                        <input value = {password} onChange = {(ev) => setPassword(ev.target.value)} type='password' name='password' id='password' placeholder='password' className='shadow border rounded w-full py-2 px-3 appearance-none focus:outline-none leading-tight focus:shadow' required></input>
                    </div>
                    <div>
                        <button className='bg-myBlue hover:bg-myPurple text-white font-bold py-2 px-7 rounded focus:outline-none'>Log In</button>
                    </div>
                </form>
                <p className='align-baseline font-medium mt-4 text-sm'>
                    Don't Have an Account?
                    <Link to="/register" className='text-blue-700'> Register</Link>
                </p>
            </div>
        </div>
    )
}

export default Login