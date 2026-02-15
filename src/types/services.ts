export interface SubService {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceCategory {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  imagePosition?: string;
  color: string;
  features: string[];
  subServices: SubService[];
}
