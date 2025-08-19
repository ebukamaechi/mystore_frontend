import React, { useState } from 'react';
import myImage from '../assets/adha-shopping-baskets-perspective-view.jpg';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

const BACKEND_API = import.meta.env.VITE_API_BASE_URL;

const Register = () => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({
        name: "", email: "", password: "", role: "customer"
    });
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    // const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");


        try {
            const response = await axios.post(`${BACKEND_API}/api/auth/register`, data, { withCredentials: true });
            // const response = await console.log(data);
            setError(null); 
            setSuccess(response.data.message);
            setData({ name: "", email: "", password: "", role: "customer" });
            // navigate('/login');

        } catch (error) {
            console.error(error);
            setError(error.response.data.message);

        } finally {
            setLoading(false);
        }

    }
    return (
        <section className=" min-h-screen flex items-center justify-center bg-gray-100 mt-16">
            <div className="flex w-full m-5 max-w-5xl bg-white shadow-md rounded-lg overflow-hidden">

                {/* Image section */}
                <div
                    className="hidden md:block md:w-3/5 bg-cover bg-center"
                    style={{ backgroundImage: `url(${myImage})` }}
                ></div>

                {/* Form section */}
                <div className="w-full md:w-2/5 p-8">
                    <h2 className="text-2xl font-bold mb-6 text-center">Create an account</h2>
                    {error && <p className='text-sm text-red-400 text-left'>{error}</p>}
                    {success && <p className='text-sm text-green-400 text-left'>{success}</p>}
                    <form onSubmit={handleRegister}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-sm text-left font-medium mb-2">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                placeholder='Enter your name'
                                value={data.name}
                                onChange={(e) => setData({ ...data, name: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm text-left font-medium mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder='Enter your email'
                                value={data.email}
                                onChange={(e) => setData({ ...data, email: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="password" className="block text-sm text-left font-medium mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                placeholder='Enter the Password'
                                value={data.password}
                                onChange={(e) => setData({ ...data, password: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div className="flex">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-gray-800 text-white py-2 px-4 rounded w-full hover:bg-gray-600 transition disabled:opacity-50"
                            >
                                {loading ? "Creating..." : "Create Account"}
                            </button>

                        </div>

                        <p className="mt-4 text-sm text-center">
                            Already have an account?{' '}
                            <NavLink to="/login" className="text-blue-500 hover:underline">
                                Login here
                            </NavLink>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Register;
