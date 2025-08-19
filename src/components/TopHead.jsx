import React from 'react';
import TopImage from '../assets/page-header-bg.jpg';

const TopHead = ({ pageName, bottomText }) => {
    return (
        <section
            className="h-55 bg-cover bg-center bg-no-repeat flex items-center justify-center text-white mt-16"
            style={{ backgroundImage: `url(${TopImage})` }}
        >
            <div className="text-center">
                <h1 className="text-5xl font-bold mb-4">
                    <span className="text-gray-800 font-playwrite">{pageName}</span>
                </h1>
                <p className="text-lg text-gray-500">{bottomText}</p>
            </div>
        </section>
    );
};

export default TopHead;
