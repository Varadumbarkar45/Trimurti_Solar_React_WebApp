import React from 'react';
import { Sun, Zap, Battery, CloudRain, Lightbulb, Droplets, ShieldCheck } from 'lucide-react';
import { ServiceItem, GalleryImage, Testimonial } from './types';

export const BUSINESS_INFO = {
  name: "Trimurti Solar Energy Associates",
  tagline: "Powering Your Future with Sustainable Solar Energy",
  phone: "+91 9579795490",
  whatsappLink: "https://wa.me/919579795490",
  email: "Trimurtisolarenergy@gmail.com",
  address: "Block 9, Korti Road Isbavi, PantNagar, Pandharpur, Maharashtra, 413304",
  mapLink: "https://maps.app.goo.gl/7XipZYUhxyN6QpTF9",
  // Approximate coordinates for Isbavi, Pandharpur area for the embed
  mapEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.6!2d75.29!3d17.70!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQyJzAwLjAiTiA3NcKwMTcnMjQuMCJF!5e0!3m2!1sen!2sin!4v1629200000000!5m2!1sen!2sin", 
};

export const PARTNER_BRANDS = [
  "Tata Power Solar",
  "Adani Solar",
  "Waaree Energies",
  "Vikram Solar",
  "Polycab",
  "Goldi Solar",
  "Growatt"
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'rooftop',
    title: "Rooftop Solar Installation",
    description: "Turn your unused roof space into a power plant. Ideal for residential and commercial buildings to reduce electricity bills significantly.",
    benefits: ["Reduce electricity bills by up to 90%", "Low maintenance", "Increase property value"],
    icon: <Sun className="w-8 h-8" />
  },
  {
    id: 'ongrid',
    title: "On-grid Solar Systems",
    description: "Connected to the utility grid. Export excess power back to the grid and earn credits through net metering.",
    benefits: ["Net metering benefits", "No batteries required", "High efficiency"],
    icon: <Zap className="w-8 h-8" />
  },
  {
    id: 'offgrid',
    title: "Off-grid Solar Systems",
    description: "Complete independence from the grid. Stores energy in batteries for use during night or power cuts.",
    benefits: ["Energy independence", "Power during blackouts", "Ideal for remote areas"],
    icon: <Battery className="w-8 h-8" />
  },
  {
    id: 'hybrid',
    title: "Hybrid Solar Systems",
    description: "The best of both worlds. Connected to the grid but also has battery backup for emergencies.",
    benefits: ["Smart energy management", "Backup power included", "Optimize savings"],
    icon: <ShieldCheck className="w-8 h-8" />
  },
  {
    id: 'water-heater',
    title: "Solar Water Heater",
    description: "Eco-friendly water heating solutions for homes and hotels. Save gas and electricity costs.",
    benefits: ["Zero electricity cost for hot water", "Long lifespan", "Works in cloudy weather"],
    icon: <CloudRain className="w-8 h-8" />
  },
  {
    id: 'water-pump',
    title: "Solar Water Pumps",
    description: "Reliable irrigation solutions for agriculture. No need for grid electricity or diesel generators.",
    benefits: ["Perfect for agriculture", "Zero fuel costs", "Automatic operation"],
    icon: <Droplets className="w-8 h-8" />
  },
  {
    id: 'street-light',
    title: "Solar Street Lighting",
    description: "Standalone lighting systems for streets, compounds, and gardens with automatic dusk-to-dawn operation.",
    benefits: ["Automatic On/Off", "No cabling required", "Weatherproof"],
    icon: <Lightbulb className="w-8 h-8" />
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Homeowner",
    content: "Trimurti Solar transformed our energy bills. The installation was quick, and the team was incredibly professional. Highly recommended!",
    rating: 5
  },
  {
    id: 2,
    name: "Amit Desai",
    role: "Business Owner",
    content: "We installed a 10kW system for our office. The ROI calculation they provided was accurate, and the system is performing perfectly.",
    rating: 5
  },
  {
    id: 3,
    name: "Sneha Patil",
    role: "Architect",
    content: "I recommend Trimurti Solar to all my clients. They use high-quality panels and their after-sales support is unmatched in the region.",
    rating: 5
  }
];

// Updated with more specific solar keywords in URLs
export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80", category: "Rooftop Solar" }, 
  { id: 2, url: "https://images.unsplash.com/photo-1613665813446-82a78c468229?w=800&q=80", category: "Solar Installation" }, 
  { id: 3, url: "https://plus.unsplash.com/premium_photo-1679917152827-c651b159077e?w=800&q=80", category: "Solar Water Heater" }, 
  { id: 4, url: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?w=800&q=80", category: "Commercial" }, 
  { id: 5, url: "https://images.unsplash.com/photo-1625301840055-7c1b7198cfc0?w=800&q=80", category: "Agricultural Pump" }, 
  { id: 6, url: "https://images.unsplash.com/photo-1559302995-f65fb96916a4?w=800&q=80", category: "Residential" } 
];