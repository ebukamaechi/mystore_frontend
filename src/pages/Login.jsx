import React, { useState } from 'react';
import myImage from '../assets/composition-black-friday-shopping-cart-with-copy-space.jpg';
import { NavLink, useNavigate } from 'react-router-dom';

const Login = ({ login }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();


    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!loginData.email || !loginData.password) {
            setError("Email and password are required.");
            setLoading(false);
            return;
        }

        try {
            const response = await login({ email: loginData.email, password: loginData.password });

            if (!response || !response.success) {
                setError(response.message || "Login failed");
                return;
            }
            // Handle successful login here (e.g., redirect or show a success message)
            console.log("Login successful:", response);
            // You can redirect the user or show a success message here
            navigate("/my-account");


        } catch (error) {
            setError(error.message);
            console.error("Login error:", error);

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
                    <h2 className="text-2xl font-bold mb-6 text-center">Login to Exclusive</h2>
                    {error && <p className='text-sm text-red-500 text-left'>{error}</p>}
                    <form onSubmit={handleLogin}>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-sm text-left font-medium mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder='Enter your email'
                                value={loginData.email}
                                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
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
                                placeholder='Enter your password'
                                value={loginData.password}
                                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div className="flex">
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-gray-800 text-white py-2 px-4 rounded w-full hover:bg-gray-600 transition disabled:opacity-50"
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>
                            <NavLink
                                to="/forgot-password"
                                className=" text-blue-400 text-sm py-2 px-4 rounded w-full transition"
                            >
                                Forgot Password?
                            </NavLink>
                        </div>

                        <p className="mt-4 text-sm text-center">
                            Don't have an account?{' '}
                            <a href="/register" className="text-blue-500 hover:underline">
                                Register here
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Login;
