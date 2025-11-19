import React, { useEffect } from 'react';
import { Shield, Users, Trophy, Target, MapPin } from 'lucide-react';
import Button from '../components/Button';
import { PARTNER_BRANDS } from '../constants';

const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24">
        {/* Header */}
        <section className="bg-brand-dark text-white py-20">
            <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">About Trimurti Solar</h1>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                    Empowering India with sustainable energy solutions. Headquartered in Pandharpur, serving all of Maharashtra.
                </p>
            </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-full md:w-1/2">
                        <img 
                            src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1000&auto=format&fit=crop" 
                            alt="Solar team" 
                            className="rounded-2xl shadow-2xl"
                        />
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="flex items-center gap-2 mb-4">
                            <MapPin className="w-5 h-5 text-brand-accent" />
                            <span className="font-bold text-brand-blue uppercase tracking-wide">Pandharpur | All Maharashtra</span>
                        </div>
                        <h2 className="text-3xl font-bold text-brand-dark mb-6">Who We Are</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Trimurti Solar Energy Associates is a premier solar solutions provider headquartered in Pandharpur, Maharashtra. With years of experience in the renewable energy sector, we have successfully executed numerous residential, commercial, and industrial projects across the entire state.
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            We partner with world-class manufacturers like <strong>{PARTNER_BRANDS.slice(0, 4).join(', ')}, and more</strong> to bring you the most reliable technology. Our mission is to make solar energy accessible and affordable for everyone.
                        </p>
                        
                        <div className="grid grid-cols-2 gap-6 mt-8">
                            <div className="p-4 bg-brand-light rounded-lg border border-gray-200">
                                <div className="font-bold text-3xl text-brand-blue mb-1">500+</div>
                                <div className="text-sm text-gray-600">Projects Completed</div>
                            </div>
                            <div className="p-4 bg-brand-light rounded-lg border border-gray-200">
                                <div className="font-bold text-3xl text-brand-blue mb-1">100%</div>
                                <div className="text-sm text-gray-600">Client Satisfaction</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Values Grid */}
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-brand-dark">Why Choose Us</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: Shield, title: "Quality Assurance", desc: "We use only Tier-1 equipment with industry-leading warranties." },
                        { icon: Users, title: "Expert Team", desc: "Certified engineers and technicians ensuring safe installation." },
                        { icon: Trophy, title: "Proven Track Record", desc: "Years of experience delivering high-performance systems." },
                        { icon: Target, title: "Customer Focus", desc: "Customized solutions designed specifically for your consumption." }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                            <item.icon className="w-12 h-12 text-brand-accent mx-auto mb-6" />
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Partners Section */}
        <section className="py-20">
            <div className="container mx-auto px-4 text-center">
                 <h2 className="text-2xl font-bold mb-8 text-gray-800">Our Trusted Technology Partners</h2>
                 <div className="flex flex-wrap justify-center gap-4">
                    {PARTNER_BRANDS.map((brand) => (
                        <span key={brand} className="px-6 py-3 bg-white border border-gray-200 rounded-full text-gray-600 font-semibold shadow-sm">
                            {brand}
                        </span>
                    ))}
                 </div>
            </div>
        </section>
    </main>
  );
};

export default About;