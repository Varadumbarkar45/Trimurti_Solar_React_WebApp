import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Star, IndianRupee, Zap } from 'lucide-react';
import Button from '../components/Button';
import SolarCalculator from '../components/SolarCalculator';
import { SERVICES, BUSINESS_INFO, TESTIMONIALS, GALLERY_IMAGES, PARTNER_BRANDS } from '../constants';

const Home: React.FC = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToCalculator = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('calculator');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center bg-brand-dark overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop" 
                alt="Solar Panels" 
                className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 to-brand-blue/70"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block bg-brand-accent/20 border border-brand-accent/50 rounded-full px-4 py-1 mb-6 backdrop-blur-sm">
                <span className="text-brand-accent font-semibold tracking-wide text-sm uppercase">#1 Solar Energy Provider in Maharashtra</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Powering Your Future with <span className="text-brand-accent">Clean Energy</span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Trimurti Solar Energy Associates helps you save money and the planet. 
              Get top-tier solar installations with guaranteed performance and lifetime support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href={BUSINESS_INFO.whatsappLink} external icon>
                Get a Free Quote
              </Button>
              <Button 
                variant="outline" 
                onClick={scrollToCalculator}
                className="!text-white !border-white hover:!bg-white hover:!text-brand-dark cursor-pointer"
              >
                Calculate Savings
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Government Subsidy Highlight Section */}
      <section className="bg-gradient-to-r from-yellow-50 to-orange-50 py-12 border-b border-orange-100">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Govt. Scheme</span>
                        <span className="text-orange-600 font-semibold text-sm">PM Surya Ghar Muft Bijli Yojana</span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Get Subsidy up to <span className="text-brand-accent">₹78,000/-</span>
                    </h2>
                    <p className="text-gray-700 mb-6 text-lg">
                        Take advantage of the new government scheme! Install rooftop solar and enjoy:
                    </p>
                    <ul className="space-y-2 mb-6">
                        <li className="flex items-center font-medium text-gray-800">
                            <CheckCircle2 className="w-5 h-5 text-green-600 mr-2" /> 300 Units Free Electricity
                        </li>
                        <li className="flex items-center font-medium text-gray-800">
                            <CheckCircle2 className="w-5 h-5 text-green-600 mr-2" /> Direct Bank Transfer Subsidy
                        </li>
                        <li className="flex items-center font-medium text-gray-800">
                            <CheckCircle2 className="w-5 h-5 text-green-600 mr-2" /> 100% Bill Reduction
                        </li>
                    </ul>
                </div>
                <div className="flex-1 flex justify-center relative">
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-2 border-orange-200 max-w-md w-full relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-brand-accent text-white px-4 py-1 rounded-bl-xl font-bold text-sm">Subsidies</div>
                        <h3 className="font-bold text-xl mb-4 border-b pb-2">Subsidy Structure</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">1 kW System</span>
                                <span className="font-bold text-green-600">₹ 30,000/-</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">2 kW System</span>
                                <span className="font-bold text-green-600">₹ 60,000/-</span>
                            </div>
                            <div className="flex justify-between items-center bg-orange-50 p-2 -mx-2 rounded">
                                <span className="text-gray-800 font-medium">3 kW & Above</span>
                                <span className="font-bold text-brand-accent text-lg">₹ 78,000/-</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-400 mt-4 text-center">Valid for residential rooftop installations.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Trusted Partners Ticker */}
      <section className="py-10 bg-white border-b border-gray-100">
         <div className="container mx-auto px-4">
            <p className="text-center text-gray-500 text-sm font-semibold uppercase tracking-widest mb-6">We use premium components from trusted brands</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                {PARTNER_BRANDS.map((brand, idx) => (
                    <div key={idx} className="text-xl md:text-2xl font-bold text-gray-400 hover:text-brand-blue flex items-center gap-2">
                        <Zap className="w-5 h-5" /> {brand}
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Our Core Services</h2>
            <p className="text-gray-600">Comprehensive solar solutions tailored to your specific energy requirements.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => (
              <div key={service.id} className="group p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{service.description}</p>
                <Link to="/services" className="inline-flex items-center text-brand-accent font-semibold hover:text-brand-dark transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
                <Button variant="secondary">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculator" className="py-20 bg-white relative scroll-mt-20">
        <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Calculate Your Savings</h2>
                <p className="text-gray-600">Find out how much you can save by switching to solar today. Enter your available roof area below.</p>
            </div>
            <div className="max-w-5xl mx-auto">
                <SolarCalculator />
            </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-brand-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
                Seamless Installation <br />
                <span className="text-brand-blue">Simple Process</span>
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                We handle everything from the initial site survey to the final grid connection. Relax while we switch you to green energy.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Site Survey & Consultation", desc: "We analyze your roof and energy needs." },
                  { title: "Custom Design & Proposal", desc: "Tailored solution with ROI calculation." },
                  { title: "Installation & Support", desc: "Professional setup with lifetime maintenance." }
                ].map((step, idx) => (
                  <div key={idx} className="flex">
                    <div className="flex-shrink-0 mr-4">
                      <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">{step.title}</h4>
                      <p className="text-gray-600">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
               <img 
                  src="https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?q=80&w=1000&auto=format&fit=crop" 
                  alt="Worker installing solar panel" 
                  className="rounded-2xl shadow-2xl"
               />
               <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block">
                  <div className="flex items-center gap-3 mb-2">
                     <div className="text-brand-accent">
                        <Star className="w-5 h-5 fill-current" />
                     </div>
                     <span className="font-bold text-gray-900">Trusted Quality</span>
                  </div>
                  <p className="text-sm text-gray-600">We use only Tier-1 panels with 25-year performance warranties.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">What Our Clients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t) => (
                    <div key={t.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                        <div className="flex text-brand-accent mb-4">
                            {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                        <p className="text-gray-300 mb-6 italic">"{t.content}"</p>
                        <div>
                            <div className="font-bold">{t.name}</div>
                            <div className="text-sm text-gray-500">{t.role}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-2">Our Projects</h2>
                    <p className="text-gray-600">A glimpse of our recent installations.</p>
                </div>
                <Link to="/gallery" className="hidden md:block">
                    <Button variant="outline">View Full Gallery</Button>
                </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {GALLERY_IMAGES.slice(0, 4).map((img) => (
                    <div key={img.id} className="aspect-square overflow-hidden rounded-xl bg-gray-100 cursor-pointer group">
                        <img 
                            src={img.url} 
                            alt={img.category} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    </div>
                ))}
            </div>
             <div className="mt-8 text-center md:hidden">
                <Link to="/gallery">
                    <Button variant="outline" fullWidth>View Full Gallery</Button>
                </Link>
            </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-brand-accent">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to Switch to Solar?</h2>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">Contact us today for a free consultation and site survey. Let's build a sustainable future together.</p>
            <Button variant="white" href="/contact" icon>Contact Us Now</Button>
        </div>
      </section>
    </main>
  );
};

export default Home;