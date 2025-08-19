import React from 'react';
import { Headphones, Truck, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: Headphones,
        title: "24/7 CUSTOMER SERVICE",
        description: "Friendly 24/7 customer support"
    },
    {
        icon: Truck,
        title: "FREE AND FAST DELIVERY",
        description: "Delivery is made within a week of placing order"
    },
    {
        icon: ShieldCheck,
        title: "MONEY BACK GUARANTEE",
        description: "Refunds are made within 30 days"
    }
];

const Company = () => {
    return (
        <section className="flex items-center justify-center bg-white p-5 ">
            <div className="flex flex-wrap items-center w-full max-w-5xl bg-white">
                {features.map((feature, index) => {
                    const IconComponent = feature.icon;
                    return (
                        <div
                            key={index}
                            className="w-full md:w-1/3 p-5 flex flex-col items-center text-center group"
                        >
                            <div className="p-3 bg-gray-300 mb-2 rounded-full transition-transform duration-300 group-hover:scale-110 shadow-md">
                                <div className="p-3 bg-black rounded-full">
                                    <IconComponent className="text-white" size={30} />
                                </div>
                            </div>
                            <h5 className="font-bold">{feature.title}</h5>
                            <p className="text-sm text-gray-500">{feature.description}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Company;
