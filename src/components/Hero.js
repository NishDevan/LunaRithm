const Hero = () => {
    return (
        <section className="relative bg-midnight-blue overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-periwinkle/20 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                {/* Main Heading */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                    Crafting Simple, <br className="hidden md:block" />
                    <span className="text-periwinkle">Powerful Web Experiences.</span>
                </h1>
    
                {/* Subheading */}
                <p className="mt-4 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                {/* Call-to-Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="px-8 py-4 bg-periwinkle text-white font-semibold rounded-full hover:bg-white hover:text-midnight-blue transition-colors duration-300 shadow-lg w-full sm:w-auto">
                        Mulai Project Anda
                    </button>
                    <button className="px-8 py-4 bg-transparent border-2 border-periwinkle text-periwinkle font-semibold rounded-full hover:bg-periwinkle hover:text-white transition-colors duration-300 w-full sm:w-auto">
                        Lihat Portofolio
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;