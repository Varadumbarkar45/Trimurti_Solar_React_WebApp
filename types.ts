export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  icon: React.ReactNode;
}

export interface GalleryImage {
  id: number;
  url: string;
  category: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface CalculatorResult {
  kwRequired: number;
  panelCount: number;
  unitsPerMonth: number;
  treesSaved: number;
  co2Saved: number;
  waterSaved: number;
}
