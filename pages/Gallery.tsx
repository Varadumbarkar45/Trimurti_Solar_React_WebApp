import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <main className="pt-24 pb-20 min-h-screen bg-gray-50">
       <section className="container mx-auto px-4">
           <div className="text-center mb-12">
               <h1 className="text-4xl font-bold text-brand-dark mb-4">Project Gallery</h1>
               <p className="text-gray-600">Explore our recent installations across residential, commercial, and agricultural sectors.</p>
           </div>

           <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
               {GALLERY_IMAGES.map((img) => (
                   <div 
                     key={img.id} 
                     className="relative group cursor-pointer break-inside-avoid rounded-xl overflow-hidden shadow-md"
                     onClick={() => setSelectedImage(img.url)}
                   >
                       <img 
                         src={img.url} 
                         alt={img.category} 
                         className="w-full h-auto transform transition-transform duration-500 group-hover:scale-105"
                         loading="lazy"
                       />
                       <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                           <div className="text-white text-center p-4">
                               <ZoomIn className="w-8 h-8 mx-auto mb-2" />
                               <p className="font-bold text-lg">{img.category}</p>
                           </div>
                       </div>
                   </div>
               ))}
           </div>
       </section>

       {/* Lightbox Modal */}
       {selectedImage && (
           <div 
             className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
             onClick={() => setSelectedImage(null)}
           >
               <button 
                 className="absolute top-4 right-4 text-white hover:text-brand-accent transition-colors"
                 onClick={() => setSelectedImage(null)}
               >
                   <X className="w-10 h-10" />
               </button>
               <img 
                 src={selectedImage} 
                 alt="Full screen view" 
                 className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain"
                 onClick={(e) => e.stopPropagation()} // Prevent click on image closing modal
               />
           </div>
       )}
    </main>
  );
};

export default Gallery;
