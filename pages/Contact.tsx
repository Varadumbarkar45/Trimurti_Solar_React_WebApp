import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import { BUSINESS_INFO, SERVICES } from '../constants';

const Contact: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate API call
    try {
      // Mock server delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Here you would normally fetch('/api/lead', { method: 'POST', body: JSON.stringify(formData) })
      console.log("Form submitted:", formData);
      
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      
      // Reset status after a few seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <main className="pt-24 pb-20 bg-gray-50">
       <div className="container mx-auto px-4">
          <div className="text-center mb-16">
              <h1 className="text-4xl font-bold text-brand-dark mb-4">Contact Us</h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                  Get in touch for a free consultation. Our team is ready to answer your solar queries.
              </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              
              {/* Contact Info Cards */}
              <div className="space-y-6 lg:col-span-1">
                  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                      <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h3>
                      
                      <div className="space-y-6">
                          <div className="flex items-start">
                              <div className="bg-blue-50 p-3 rounded-lg mr-4">
                                  <Phone className="w-6 h-6 text-brand-blue" />
                              </div>
                              <div>
                                  <p className="text-sm text-gray-500 mb-1">Phone / WhatsApp</p>
                                  <a href={`tel:${BUSINESS_INFO.phone}`} className="font-semibold text-gray-900 hover:text-brand-accent block">
                                      {BUSINESS_INFO.phone}
                                  </a>
                                  <a href={BUSINESS_INFO.whatsappLink} target="_blank" rel="noreferrer" className="text-sm text-brand-green mt-1 inline-block font-medium hover:underline">
                                      Chat on WhatsApp
                                  </a>
                              </div>
                          </div>

                          <div className="flex items-start">
                              <div className="bg-blue-50 p-3 rounded-lg mr-4">
                                  <Mail className="w-6 h-6 text-brand-blue" />
                              </div>
                              <div>
                                  <p className="text-sm text-gray-500 mb-1">Email Address</p>
                                  <a href={`mailto:${BUSINESS_INFO.email}`} className="font-semibold text-gray-900 hover:text-brand-accent break-all">
                                      {BUSINESS_INFO.email}
                                  </a>
                              </div>
                          </div>

                          <div className="flex items-start">
                              <div className="bg-blue-50 p-3 rounded-lg mr-4">
                                  <MapPin className="w-6 h-6 text-brand-blue" />
                              </div>
                              <div>
                                  <p className="text-sm text-gray-500 mb-1">Office Location</p>
                                  <p className="font-semibold text-gray-900">
                                      {BUSINESS_INFO.address}
                                  </p>
                                  <a href={BUSINESS_INFO.mapLink} target="_blank" rel="noreferrer" className="text-sm text-brand-blue mt-1 inline-block font-medium hover:underline">
                                      View on Google Maps
                                  </a>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 lg:col-span-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
                  
                  {status === 'success' ? (
                      <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center">
                          <h4 className="text-xl font-bold mb-2">Thank You!</h4>
                          <p>Your message has been sent successfully. We will contact you shortly.</p>
                          <Button variant="outline" onClick={() => setStatus('idle')} className="mt-4">Send Another</Button>
                      </div>
                  ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                                  <input 
                                    type="text" 
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                  />
                              </div>
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                  <input 
                                    type="tel" 
                                    name="phone"
                                    required
                                    pattern="[0-9]{10}"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all"
                                    placeholder="9876543210"
                                  />
                              </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                  <input 
                                    type="email" 
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all"
                                    placeholder="john@example.com"
                                  />
                              </div>
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Interested Service</label>
                                  <select 
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all bg-white"
                                  >
                                      <option value="">Select a Service</option>
                                      {SERVICES.map(s => (
                                          <option key={s.id} value={s.title}>{s.title}</option>
                                      ))}
                                      <option value="Other">Other Inquiry</option>
                                  </select>
                              </div>
                          </div>

                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                              <textarea 
                                name="message"
                                rows={4}
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all resize-none"
                                placeholder="Tell us about your requirement..."
                              ></textarea>
                          </div>

                          <Button type="submit" fullWidth disabled={status === 'submitting'}>
                              {status === 'submitting' ? (
                                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Sending...</>
                              ) : (
                                  <><Send className="w-5 h-5 mr-2" /> Send Message</>
                              )}
                          </Button>
                      </form>
                  )}
              </div>
          </div>

          {/* Google Map Embed */}
          <div className="mt-16 rounded-2xl overflow-hidden shadow-lg h-[400px] border border-gray-200">
              <iframe 
                src={BUSINESS_INFO.mapEmbedSrc}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                title="Trimurti Solar Location"
              ></iframe>
          </div>
       </div>
    </main>
  );
};

export default Contact;
