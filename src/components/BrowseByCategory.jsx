import React from 'react';
import { Glasses, Headphones, Shirt, Smartphone, Watch } from 'lucide-react';

const categories = [
    { icon: Headphones, name: 'Headphones' },
    { icon: Shirt, name: 'Shirts' },
    { icon: Smartphone, name: 'Smartphones' },
    { icon: Watch, name: 'Watches' },
    { icon: Glasses, name: 'Glasses' },
];

const BrowseByCategory = () => {
    return (
        <section className="bg-white p-6 ">
            <h2 className="text-2xl font-bold mb-8 text-gray-700 text-center">
                Browse by Category
            </h2>

            <div className="flex items-center justify-center">
                <div className="mb-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 max-w-5xl w-full">
                    {categories.map((category, index) => {
                        const IconComponent = category.icon;
                        return (
                            <div
                                key={index}
                                className="flex flex-col items-center text-center p-4 border border-gray-400 rounded-lg transition-all duration-300 hover:scale-105 hover:bg-gray-50 group cursor-pointer"
                            >
                                <div className="p-3 bg-gray-300 mb-2 rounded-full transition-transform duration-300 group-hover:scale-110 shadow-md">
                                    <div className="p-3 bg-black rounded-full">
                                        <IconComponent className="text-white" size={25} />
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 group-hover:text-gray-800">{category.name}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default BrowseByCategory;
