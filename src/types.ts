export interface NavLink {
  id: string;
  label: string;
  url: string;
}

export interface ServiceItem {
  id: string;
  iconClass: string;
  title: string;
  description: string;
}

export interface AccordionData {
  id: string;
  title: string;
  content: string;
}

export interface ProjectPanelData {
  id: string;
  title: string;
  bgImage: string;
  videoUrl: string;
  overlayClass: string;
  playLabel: string;
}

export interface AboutPanelData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  iconClass: string;
  teaser: string;
}

export interface NewsCardData {
  id: string;
  image: string;
  date: string;
  readTime: string;
  title: string;
  category: string;
  authorName: string;
  authorAvatar: string;
}

export interface TestimonialData {
  id: string;
  initials: string;
  initialsBg: string;
  name: string;
  role: string;
  content: string;
  score: string;
  stars: number;
}
