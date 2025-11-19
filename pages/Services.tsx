import React, { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import { SERVICES, BUSINESS_INFO } from '../constants';

const Services: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-24 pb-20">
      {/* Header */}
      <section className="bg-brand-light py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold text-brand-dark mb-4">Our Services</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
                From small residential setups to large commercial power plants, we provide end-to-end solar solutions tailored to your needs.
            </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12">
            {SERVICES.map((service, index) => (
                <div 
                    key={service.id} 
                    id={service.id}
                    className={`flex flex-col md:flex-row gap-8 items-center p-8 rounded-3xl border border-gray-100 shadow-lg bg-white ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                >
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-brand-light flex items-center justify-center text-brand-blue shadow-inner">
                            <div className="scale-[2]">
                                {service.icon}
                            </div>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">{service.title}</h2>
                        <p className="text-gray-600 text-lg mb-6 leading-relaxed">{service.description}</p>
                        
                        <div className="mb-8">
                            <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {service.benefits.map((benefit, idx) => (
                                    <li key={idx} className="flex items-center text-gray-700">
                                        <CheckCircle className="w-5 h-5 text-brand-green mr-2 flex-shrink-0" />
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button href={BUSINESS_INFO.whatsappLink} external variant="primary" icon>
                            Request Quote
                        </Button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </main>
  );
};

export default Services;
