import HeroImg from '../assets/arrangement-black-friday-shopping-carts-with-copy-space.jpg'
const Hero = () => {
    return (
        <section
            className="h-screen pt-16 bg-cover bg-no-repeat bg-center flex items-center justify-center text-white"
            style={{ backgroundImage: `url(${HeroImg})` }}
        >
            <div className="text-center">
                <h1 className="text-5xl font-bold mb-4">
                    Welcome to <span className="font-playwrite">Ayo</span>
                </h1>
                <p className="text-lg">Explore our features and offerings</p>
            </div>
        </section>
    );
};

export default Hero;
