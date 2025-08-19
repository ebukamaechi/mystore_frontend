import { Facebook, Instagram, MessageCirclePlus } from "lucide-react";
import { NavLink } from "react-router-dom";
const Footer = () => {
    return (
        <footer className="bg-gray-600 text-white">
            {/* Top Section */}
            <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row justify-between text-left items-start gap-8">

                {/* Logo / Brand */}
                <div>
                    <h1 className="text-2xl font-bold font-playwrite">Ayo.</h1>
                    <p className="text-gray-400 text-sm mt-1 font-ink-free">
                        Address: 123 Main St, Anytown, USA
                    </p>
                </div>
                {/* Customer - Pages */}
                <div>
                    <h3 className="font-semibold mb-3">Customer</h3>
                    <ul className="flex flex-col space-y-2 text-sm">
                        <li><NavLink to="/my-account" className="hover:text-gray-300">My Account</NavLink></li>
                        <li><a href="#" className="hover:text-gray-300">Order History</a></li>
                        <li><a href="#" className="hover:text-gray-300">Order Tracking</a></li>
                        <li><a href="#" className="hover:text-gray-300">Returns</a></li>
                    </ul>
                </div>
                {/* Links - Legal */}
                <div>
                    <h3 className="font-semibold mb-3">Legal</h3>
                    <ul className="flex flex-col space-y-2 text-sm">
                        <li><a href="#" className="hover:text-gray-300">Terms & Conditions</a></li>
                        <li><a href="#" className="hover:text-gray-300">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-gray-300">FAQ</a></li>
                        <li><a href="#" className="hover:text-gray-300">Cookies</a></li>
                    </ul>
                </div>

                {/* Links - Pages */}
                <div>
                    <h3 className="font-semibold mb-3">Pages</h3>
                    <ul className="flex flex-col space-y-2 text-sm">
                        <li><NavLink to="/" className="hover:text-gray-300">Home</NavLink></li>
                        <li><NavLink to="/about" className="hover:text-gray-300">About</NavLink></li>
                        <li><NavLink to="/services" className="hover:text-gray-300">Services</NavLink></li>
                        <li><NavLink to="/contact" className="hover:text-gray-300">Contact</NavLink></li>
                    </ul>
                </div>

                {/* Social Icons */}
                <div>
                    <h3 className="font-semibold mb-3">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="#" aria-label="Facebook" className="hover:text-gray-300">
                            <Facebook size={20} />
                        </a>
                        <a href="#" aria-label="Message" className="hover:text-gray-300">
                            <MessageCirclePlus size={20} />
                        </a>
                        <NavLink to="https://instagram.com/helloebuka" aria-label="Instagram" className="hover:text-gray-300">
                            <Instagram size={20} />
                        </NavLink>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-gray-800 text-gray-400 py-3">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-sm">
                    <p>Made with ❤️ by Chukwuebuka and the Dev Team.</p>
                    <p>© Ayo Inc {new Date().getFullYear()}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
