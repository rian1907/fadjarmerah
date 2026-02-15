export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface CompanyInfo {
  name: string;
  legalName: string;
  logoUrl: string;
  mapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  tagline: string;
  description: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  foundedYear: number;
  npwp: string;
  siup: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface TeamMember {
  name: string;
  position: string;
  image: string;
  bio?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  icon: string;
}

export interface USPItem {
  icon: string;
  title: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
