import { animate, stagger } from 'animejs';
import { loadBlog, loadPortfolio, loadServices, sortServices, filterPortfolio } from './data';
import { applyLanguage, translations } from './i18n';
import { getLanguage, getTheme, saveLanguage, saveTheme } from './settings';
import { validateContact, type FormValues } from './validation';
import type { BlogPost, Language, PortfolioItem, Service, Theme, ContactRequest } from './types';
import './style.css';

let services: Service[] = [];
let portfolio: PortfolioItem[] = [];
let blog: BlogPost[] = [];
let language: Language = getLanguage();
let theme: Theme = getTheme();
const $ = <T extends HTMLElement>(selector: string): T => {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Элемент ${selector} не найден`);
  return element;
};
const t = (key: string): string => translations[language][key] ?? key;
const money = (value: number): string => new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);

function showError(container: HTMLElement, retry: () => void): void {
  container.hidden = false;
  container.innerHTML = `<p>${t('loadingError')}</p><button class="retry-button" type="button">${t('retry')} ↻</button>`;
  container.querySelector('button')?.addEventListener('click', retry);
}
function renderServices(): void {
  const sorted = sortServices(services, ($('#service-sort') as HTMLSelectElement).value);
  $('#services-list').innerHTML = sorted.map(service => `
    <article class="service-card"><div class="service-card-top"><span class="service-icon">${service.icon}</span><span class="service-number">0${service.id}</span></div>
      <h3>${escapeHtml(service.title)}</h3><p>${escapeHtml(service.description)}</p>
      <div class="service-tags">${service.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
      <div class="service-meta"><div><span>${t('serviceDuration')}</span><strong>${escapeHtml(service.duration)}</strong></div><div><span>${t('servicePrice')}</span><strong>${money(service.price)}</strong></div></div>
      <a class="service-arrow" href="#contact" aria-label="${escapeHtml(service.title)}">↗</a></article>`).join('');
  animate('.service-card', { opacity: [0, 1], translateY: [18, 0], delay: stagger(75), duration: 550, ease: 'out(3)' });
}
function renderPortfolio(category = 'all'): void {
  const items = filterPortfolio(portfolio, category);
  $('#portfolio-list').innerHTML = items.map(item => `<article class="project-card project-${item.color}"><div class="project-art"><span class="project-index">${item.number} / 06</span><div class="project-symbol">${escapeHtml(item.symbol).replaceAll('\n', '<br>')}</div><span class="project-visual-label">PIXELCRAFT SELECTED</span></div><div class="project-info"><div><span class="project-type">${escapeHtml(item.type)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></div><a href="#contact" aria-label="${escapeHtml(item.title)}">↗</a></div></article>`).join('');
  animate('.project-card', { opacity: [0, 1], translateY: [20, 0], delay: stagger(65), duration: 500, ease: 'out(3)' });
}
function renderBlog(): void {
  $('#blog-list').innerHTML = blog.map((post, index) => `<article class="journal-card"><div class="journal-meta"><span>${escapeHtml(post.category)}</span><span>${escapeHtml(post.date)} · ${escapeHtml(post.readTime)}</span></div><div class="journal-index">0${index + 1}</div><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.excerpt)}</p><a href="#contact">${t('blogRead')} <span>↗</span></a></article>`).join('');
  animate('.journal-card', { opacity: [0, 1], translateY: [16, 0], delay: stagger(80), duration: 550, ease: 'out(3)' });
}
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
}
async function refreshServices(): Promise<void> {
  const error = $('#services-error'); error.hidden = true; $('#services-list').innerHTML = '<div class="loading-state">…</div>';
  try { services = await loadServices(); renderServices(); } catch { showError(error, () => void refreshServices()); }
}
async function refreshPortfolio(): Promise<void> {
  const error = $('#portfolio-error'); error.hidden = true; $('#portfolio-list').innerHTML = '<div class="loading-state">…</div>';
  try { portfolio = await loadPortfolio(); renderPortfolio(); } catch { showError(error, () => void refreshPortfolio()); }
}
async function refreshBlog(): Promise<void> {
  const error = $('#blog-error'); error.hidden = true; $('#blog-list').innerHTML = '<div class="loading-state">…</div>';
  try { blog = await loadBlog(); renderBlog(); } catch { showError(error, () => void refreshBlog()); }
}
function applyTheme(): void {
  document.documentElement.dataset.theme = theme;
  $('#theme-toggle').textContent = theme === 'dark' ? '☼' : '☾';
  saveTheme(theme);
}
function setupForm(): void {
  const form = $('#contact-form') as HTMLFormElement;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const values: FormValues = { name: String(data.get('name') ?? ''), email: String(data.get('email') ?? ''), service: String(data.get('service') ?? ''), message: String(data.get('message') ?? ''), consent: ($('#consent') as HTMLInputElement).checked };
    const errors = validateContact(values);
    form.querySelectorAll('.field-error').forEach(element => element.classList.remove('field-error'));
    if (errors.length) {
      errors.forEach(field => form.querySelector(`[name="${field}"]`)?.classList.add('field-error'));
      $('#form-status').textContent = t('formError'); $('#form-status').className = 'form-status error';
      return;
    }
    const request: ContactRequest = { name: values.name.trim(), email: values.email.trim(), service: values.service, message: values.message.trim(), createdAt: new Date().toISOString() };
    try {
      const saved = JSON.parse(localStorage.getItem('pixelcraft-requests') ?? '[]') as ContactRequest[];
      saved.push(request); localStorage.setItem('pixelcraft-requests', JSON.stringify(saved));
      form.reset(); $('#form-status').textContent = t('formSuccess'); $('#form-status').className = 'form-status success';
      animate('#form-status', { opacity: [0, 1], translateY: [6, 0], duration: 350 });
    } catch {
      $('#form-status').textContent = t('formError'); $('#form-status').className = 'form-status error';
    }
  });
}
function setupInteractions(): void {
  $('#service-sort').addEventListener('change', renderServices);
  $('#portfolio-filters').addEventListener('click', event => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-category]');
    if (!button) return;
    $('#portfolio-filters').querySelectorAll('.filter-button').forEach(item => item.classList.remove('active'));
    button.classList.add('active'); renderPortfolio(button.dataset.category ?? 'all');
  });
  $('#theme-toggle').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; applyTheme(); });
  $('#language-toggle').addEventListener('click', () => {
    language = language === 'ru' ? 'en' : 'ru'; saveLanguage(language); applyLanguage(language);
    if (services.length) renderServices(); if (portfolio.length) renderPortfolio($('#portfolio-filters .active')?.getAttribute('data-category') ?? 'all'); if (blog.length) renderBlog();
  });
  $('#menu-toggle').addEventListener('click', () => $('.nav').classList.toggle('nav-open'));
  document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => $('.nav').classList.remove('nav-open')));
}
function startAnimations(): void {
  animate('.hero-copy > *', { opacity: [0, 1], translateY: [22, 0], delay: stagger(100), duration: 750, ease: 'out(3)' });
  animate('.art-core', { scale: [0.7, 1], rotate: [-18, 0], opacity: [0, 1], duration: 1000, ease: 'out(4)' });
  animate('.art-spark', { rotate: '1turn', scale: [0.5, 1], duration: 1200, ease: 'out(3)' });
}

applyTheme(); applyLanguage(language); setupInteractions(); setupForm(); startAnimations();
void Promise.all([refreshServices(), refreshPortfolio(), refreshBlog()]);
