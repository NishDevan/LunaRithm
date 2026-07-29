const About = () => {
    return (
        <section id="about" className="py-20 lg:py-32 bg-white">
            <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column Here */}
                    <div className="space-y-8">
                        
                        {/* About Us */}
                        <div className="inline-block px-4 py-1.5 rounded-full bg-periwinkle/10 border border-periwinkle/20">
                            <span className="text-periwinkle font-semibold text-sm tracking-wider uppercase">
                                About Us
                            </span>
                        </div>

                        {/* Headline */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-midnight-blue leading-tight">
                            Creating Innovative Web Solutions <br />
                            <span className="text-periwinkle">For Your Business</span>
                        </h2>

                        {/* Description */}
                        <div className="space-y-4">
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                        </div>

                        {/* Stats Here Maybe */}
                        <div className="pt-4 flex items-center gap-8 border-t border-slate-100">
                            <div className="border-l-4 border-periwinkle pl-4">
                                <p className="text-3xl font-extrabold text-midnight-blue">2+</p>
                                <p className="text-sm text-slate-500 font-medium mt-1">Years of Experience</p>
                            </div>
                            <div className="border-l-4 border-periwinkle pl-4">
                                <p className="text-3xl font-extrabold text-midnight-blue">8</p>
                                <p className="text-sm text-slate-500 font-medium mt-1">Team Members</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column Here */}
                    <div className="relative">

                        {/* Decorations */}
                        <div className="absolute -inset-4 bg-periwinkle/10 rounded-[3rem] transform -rotate-3 transition-transform hover:rotate-0 duration-500"></div>

                        {/* Image Here */}
                        <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-midnight-blue rounded-[2.5rem] overflow-hidden shadow-2xl flex items-center justify-center p-8">
                            <div className="text-center text-white/50 border-2 border-white/20 border-dashed rounded-2xl w-full h-full flex flex-col items-center justify-center gap-4">
                                <svg className="w-16 h-16 text-periwinkle opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p className="font-medium tracking-wide">Image Placeholder<br/><span className="text-sm font-normal opacity-70">800 x 800px</span></p>
                            </div>
                        </div>

                        {/* Elemen Melayang (Floating Card) */}
                        <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                            <p className="text-midnight-blue font-bold text-lg mb-1">Simplicity</p>
                            <p className="text-slate-500 text-sm">is our ultimate sophistication.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;