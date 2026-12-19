export interface Service {
  id: number; title: string; description: string; price: number;
  duration: string; icon: string; tags: string[];
}
export interface PortfolioItem {
  id: number; title: string; category: 'branding' | 'web' | 'digital';
  type: string; description: string; color: string; symbol: string; number: string;
}
export interface BlogPost {
  id: number; category: string; date: string; readTime: string;
  title: string; excerpt: string;
}
export interface ContactRequest {
  name: string; email: string; service: string; message: string;
  createdAt: string;
}
export type Language = 'ru' | 'en';
export type Theme = 'light' | 'dark';
