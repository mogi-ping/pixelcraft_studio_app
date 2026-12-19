import type { BlogPost, PortfolioItem, Service } from './types';

export async function loadJson<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Не удалось загрузить ${path}: ${response.status}`);
  return response.json() as Promise<T>;
}
export const loadServices = (): Promise<Service[]> => loadJson<Service[]>('./data/services.json');
export const loadPortfolio = (): Promise<PortfolioItem[]> => loadJson<PortfolioItem[]>('./data/portfolio.json');
export const loadBlog = (): Promise<BlogPost[]> => loadJson<BlogPost[]>('./data/blog.json');

export function sortServices(items: Service[], mode: string): Service[] {
  const result = [...items];
  if (mode === 'name-asc') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  if (mode === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (mode === 'price-desc') result.sort((a, b) => b.price - a.price);
  return result;
}
export function filterPortfolio(items: PortfolioItem[], category: string): PortfolioItem[] {
  return category === 'all' ? [...items] : items.filter(item => item.category === category);
}
