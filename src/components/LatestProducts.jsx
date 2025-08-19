import React from "react";
import { Star, Heart, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const sampleProducts = [
    {
        name: "Stylish Jacket",
        image: "https://picsum.photos/300/200?random=1",
        price: 59.99,
    },
    {
        name: "Classic Sneakers",
        image: "https://picsum.photos/300/200?random=2",
        price: 89.99,
    },
    {
        name: "Smart Watch",
        image: "https://picsum.photos/300/200?random=3",
        price: 129.99,
    },
    {
        name: "Leather Bag",
        image: "https://picsum.photos/300/200?random=4",
        price: 199.99,
    },
    {
        name: "Stylish Jacket",
        image: "https://picsum.photos/300/200?random=1",
        price: 59.99,
    },
    {
        name: "Classic Sneakers",
        image: "https://picsum.photos/300/200?random=2",
        price: 89.99,
    },
    {
        name: "Smart Watch",
        image: "https://picsum.photos/300/200?random=3",
        price: 129.99,
    },
    {
        name: "Leather Bag",
        image: "https://picsum.photos/300/200?random=4",
        price: 199.99,
    },
];

const LatestProducts = ({ title = "Latest Products", products = sampleProducts }) => {
    const navigate = useNavigate();
    return (
        <section className="bg-gray-50 py-12">
            <div className="max-w-6xl mx-auto px-4">
                {/* Section Title */}
                <h2 className="text-2xl font-bold mb-8 text-gray-700">{title}</h2>

                {/* Products Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 p-4">
                    {products.map((product, index) => (
                        <div
                            key={index}
                            className="relative bg-white rounded-t-lg shadow-lg overflow-hidden transform transition-all duration-600 hover:-translate-y-2 hover:bg-gray-800 group"
                        >
                            {/* Image Wrapper */}
                            <div className="relative overflow-hidden">
                                {/* Wishlist Icon */}
                                <button className="absolute top-3 left-3 bg-white rounded-full p-1 shadow-md hover:bg-gray-200 transition z-10">
                                    <Heart size={18} className="text-red-500" />
                                </button>

                                {/* Product Image */}
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-300"
                                />

                                {/* View Button */}
                                <button
                                    onClick={() => navigate(`/product/${product.name}`)}
                                    className="cursor-pointer absolute bottom-0 left-0 w-full bg-black/70 text-white py-2 opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2">
                                    <Eye size={16} /> View
                                </button>
                            </div>

                            {/* Info Section */}
                            <div className="p-4 transition-all duration-500">
                                <h3 className="mt-4 text-lg font-semibold group-hover:text-white text-gray-800">
                                    {product.name}
                                </h3>
                                <p className="mt-2 text-gray-600 group-hover:text-gray-300">
                                    ₦{product.price}
                                </p>

                                {/* Add to Cart Button */}
                                <button className="mt-4 w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-700 transition">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestProducts;
