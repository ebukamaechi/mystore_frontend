import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Heart } from 'lucide-react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <header className='shadow-md text-gray-800 bg-white fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300'>
            <div className='container mx-auto flex justify-between items-center px-4 py-4'>

                {/* {logo} */}
                <NavLink to="/"><h1 className="text-2xl font-bold font-playwrite">Ayo.</h1></NavLink>
                

                {/* {desktop} */}
                <nav className='hidden md:flex space-x-4'>
                    <NavLink to="/" className="hover:text-gray-500 transition">Home</NavLink >
                    <NavLink to="/shop" className="hover:text-gray-500 transition">Shop</NavLink >
                    <NavLink to="/categories" className="hover:text-gray-500 transition">Categories</NavLink >
                    <NavLink to="/blog" className="hover:text-gray-500 transition">Blog</NavLink >
                </nav>
                {/* {cart wishlist login icons} */}
                <div className='hidden md:flex space-x-4'>
                     <NavLink to="/wishlist" className="hover:text-gray-500 transition">
                        <Heart size={24} />
                    </NavLink >
                    <NavLink to="/cart" className="hover:text-gray-500 transition">
                        <ShoppingCart size={24} />
                    </NavLink >
                   
                    <NavLink to="/my-account" className="hover:text-gray-500 transition">
                        <User size={24} />
                    </NavLink >
                </div>
                <button className='md:hidden'
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>


            {isOpen && (
                <div className='md:hidden bg-gray-800 border-t text-white border-gray-500 transition'>
                    <nav className='flex flex-col space-y-4 p-4'>
                        <NavLink to="/" className="block py-2 px-4 hover:bg-gray-700">Home</NavLink >
                        <NavLink href="#" className="block py-2 px-4 hover:bg-gray-700">About</NavLink >
                        <NavLink href="#" className="block py-2 px-4 hover:bg-gray-700">Services</NavLink >
                        <NavLink href="#" className="block py-2 px-4 hover:bg-gray-700">Contact</NavLink >
                    </nav>
                    <div className='flex items-center justify-center space-x-4 p-4'>
                        <NavLink href="#" className="hover:text-gray-300">
                            <ShoppingCart size={24} />
                        </NavLink >
                        <NavLink href="#" className="hover:text-gray-300">
                            <Heart size={24} />
                        </NavLink >
                        <NavLink href="#" className="hover:text-gray-300">
                            <User size={24} />
                        </NavLink >
                    </div>
                </div>
            )}
        </header>
    )
}

export default Header