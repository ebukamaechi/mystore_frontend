import React from 'react'
// import { useNavigate } from 'react-router-dom'
import Hero from '../components/Hero';
import Company from '../components/Company';
import FeaturedProducts from '../components/FeaturedProducts';
import LatestProducts from '../components/LatestProducts';
import TopImage from '../assets/beautiful-black-girl-with-shopping-bags-city.jpg';
import BrowseByCategory from '../components/BrowseByCategory';

const Sectional = () => {
  return (
    <section
      className="relative h-[40vh] md:h-[40vh] lg:h-[60vh] bg-cover bg-center bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${TopImage})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Text Content */}
      <div className="relative z-10 text-left px-4 md:absolute md:mx-5 md:left-0 ">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-playwrite text-white">
          Shop in Comfort
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-xl mx-auto">
          Discover stylish collections with unbeatable comfort.
        </p>
        <button className='bg-gray-800 text-white p-3 hover:bg-gray-700 transition-all duration-300 rounded mt-3'>
          Shop now
        </button>
      </div>
    </section>
  );
}

const Home = () => {
  // const navigate = useNavigate();
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BrowseByCategory/>
      <Sectional />
      <LatestProducts/>
      {/* <section>
      <h1>Home</h1>
      <button
        onClick={() => navigate("/about")}
        className='bg-gray-400 rounded p-2 hover:bg-blue-600 transition-all duration-300' >Welcome</button>
    </section> */}
      <Company />
    </>
  )
}

export default Home