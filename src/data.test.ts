import { describe, expect, it } from 'vitest';
import { filterPortfolio, sortServices } from './data';
import type { PortfolioItem, Service } from './types';
const services: Service[] = [
  { id: 1, title: 'Веб-дизайн', description: '', price: 35000, duration: '', icon: '', tags: [] },
  { id: 2, title: 'Брендинг', description: '', price: 45000, duration: '', icon: '', tags: [] },
  { id: 3, title: 'Разработка', description: '', price: 60000, duration: '', icon: '', tags: [] }
];
const projects: PortfolioItem[] = [
  { id: 1, title: 'A', category: 'branding', type: '', description: '', color: '', symbol: '', number: '01' },
  { id: 2, title: 'B', category: 'web', type: '', description: '', color: '', symbol: '', number: '02' }
];
describe('sortServices', () => {
  it('sorts by ascending price without mutating source', () => {
    expect(sortServices(services, 'price-asc').map(item => item.price)).toEqual([35000, 45000, 60000]);
    expect(services[0].title).toBe('Веб-дизайн');
  });
  it('sorts by descending price', () => { expect(sortServices(services, 'price-desc').map(item => item.price)).toEqual([60000, 45000, 35000]); });
  it('sorts by title', () => { expect(sortServices(services, 'name-asc').map(item => item.title)).toEqual(['Брендинг', 'Веб-дизайн', 'Разработка']); });
});
describe('filterPortfolio', () => {
  it('returns only selected category', () => { expect(filterPortfolio(projects, 'branding').map(item => item.id)).toEqual([1]); });
  it('returns all projects for all category', () => { expect(filterPortfolio(projects, 'all')).toHaveLength(2); });
});
