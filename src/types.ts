export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  benefits: string[];
  recommendedFrequency?: string;
  isPopular?: boolean;
}

export interface Testimony {
  id: string;
  name: string;
  role: string;
  company?: string;
  rating: number;
  comment: string;
  type: 'residential' | 'commercial';
}

export interface BTUResult {
  recommendedBTU: number;
  environmentType: string;
  area: number;
}

export interface ContactFormInput {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  message: string;
  btuInfo?: string;
}
