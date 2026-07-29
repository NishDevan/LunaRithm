import { FiCode, FiLayout, FiSettings, FiArrowRight } from "react-icons/fi";

const Services = () => {
    const servicesData = [
    {
        title: "Web Development",
        description: "Kami membangun website sederhana yang cepat, responsif, dan fungsional sesuai dengan kebutuhan bisnis Anda.",
        icon: <FiCode className="w-8 h-8 text-periwinkle" />
    },
    {
        title: "UI/UX Design",
        description: "Desain antarmuka yang clean dan intuitif, memberikan pengalaman pengguna (UX) terbaik untuk pengunjung website Anda.",
        icon: <FiLayout className="w-8 h-8 text-periwinkle" />
    },
    {
        title: "Maintenance & Support",
        description: "Layanan pemeliharaan berkala untuk memastikan website Anda selalu aman, up-to-date, dan berjalan optimal tanpa kendala.",
        icon: <FiSettings className="w-8 h-8 text-periwinkle" />
    },
    ];

    return (
        <section className="py-20 lg:py-32 bg-slate-50" id="services">
            <div className="container mx-auto px-6 md:px-12 max-w-7xl">
            
            {/* Header Section */}
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <div className="inline-block px-4 py-1.5 rounded-full bg-periwinkle/10 border border-periwinkle/20 mb-2">
                <span className="text-periwinkle font-semibold text-sm tracking-wider uppercase">
                    Our Services
                </span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-midnight-blue leading-tight">
                Solusi Digital untuk <br className="hidden sm:block" />
                <span className="text-periwinkle">Kebutuhan Anda.</span>
                </h2>
                <p className="text-slate-600 text-lg">
                Kami fokus pada hal-hal yang esensial. Memberikan layanan terbaik tanpa kerumitan yang tidak perlu.
                </p>
            </div>

            {/* Grid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {servicesData.map((service, index) => (
                <div 
                    key={index}
                    className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:border-periwinkle/30 transition-all duration-300 group flex flex-col h-full"
                >
                    {/* Icon Container */}
                    <div className="w-16 h-16 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-periwinkle/10 group-hover:scale-110 transition-all duration-300">
                    {service.icon}
                    </div>
                    
                    {/* Text Content */}
                    <h3 className="text-2xl font-bold text-midnight-blue mb-4">
                    {service.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                    {service.description}
                    </p>
                    
                    {/* Tombol Learn More (Sederhana dengan icon panah) */}
                    <div className="mt-auto">
                    <a href="#" className="inline-flex items-center gap-2 text-periwinkle font-semibold hover:text-midnight-blue transition-colors">
                        Pelajari Lebih Lanjut
                        <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transtion-transform" />
                    </a>
                    </div>
                </div>
                ))}
            </div>

            </div>
        </section>
    );
};

export default Services;