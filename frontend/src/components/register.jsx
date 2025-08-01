import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const Register = () => {

    const navigateTo = useNavigate();

    const [message, setMessage] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("Student");

    const handleRegister = async(ev) =>{
        ev.preventDefault();
        axios.defaults.withCredentials = true;
    
        try {
            const response = await axios.post("http://localhost:5000/auth/register", {
                username,
                password,
                role
            });
            setMessage(response.message);

            navigateTo("/login")
        } 
        catch (error) {
            alert("Login failed: " + error.response.data.message);
        }
    }

    return (
        <div className='h-[calc(100vh-150px)] flex justify-center items-center'>
                <div className='w-full max-w-sm max-auto bg-slate-100 shadow-md rounded px-8 pt-6 pb-8 mb-4'>
                    <h2 className='text-x1 font-semibold mb-4'>Register</h2>

                    <form onSubmit={handleRegister}>
                        <div className='mb-4'>
                            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='username' >Username</label>
                            <input onChange={(ev) => setUsername(ev.target.value)} type='text' name='username' id='username' placeholder='username' className='shadow border rounded w-full py-2 px-3 appearance-none focus:outline-none leading-tight focus:shadow' required></input>
                        </div>

                        <div className='mb-4'>
                            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>Password</label>
                            <input onChange={(ev) => setPassword(ev.target.value)} type='password' name='password' id='password' placeholder='password' className='shadow border rounded w-full py-2 px-3 appearance-none focus:outline-none leading-tight focus:shadow' required></input>
                        </div>
                        {
                            message && <p className='text-red-500 text-xs italic mb-3'>{message}</p>
                        }
                        <div className='mb-4'>
                            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='role'>Who Are You?</label>

                            <div className="relative">
                                <select
                                    name='role'
                                    id='role'
                                    className='shadow border rounded w-full py-2 px-3 focus:outline-none leading-tight focus:shadow pr-10'
                                    required
                                    value={role}
                                    onChange={(ev) => setRole(ev.target.value)}
                                >
                                    <option value='Student'>Student</option>
                                    <option value='Faculty'>Faculty</option>                                                                           
                                    <option value='Librarian'>Librarian</option>
                                    <option value='Admin'>Admin</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <button className='bg-myBlue hover:bg-myPurple text-white font-bold py-1 px-5 rounded focus:outline-none'>Register</button>
                        </div>
                    </form>
                    <p className='align-baseline font-medium mt-4 text-sm'>
                        Already Registered?
                        <Link to="/login" className='text-blue-500'> Login</Link>
                    </p>
                </div>
            </div>
    )
}

export default Register