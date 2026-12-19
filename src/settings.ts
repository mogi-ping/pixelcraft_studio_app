import type { Language, Theme } from './types';

export function getCookie(name: string): string | null {
  const entry = document.cookie.split('; ').find(item => item.startsWith(`${name}=`));
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : null;
}
export function setCookie(name: string, value: string, days?: number): void {
  const expiry = days ? `; expires=${new Date(Date.now() + days * 86400000).toUTCString()}` : '';
  document.cookie = `${name}=${encodeURIComponent(value)}${expiry}; path=/; SameSite=Lax`;
}
export function getTheme(): Theme { return getCookie('pc-theme') === 'light' ? 'light' : 'dark'; }
export function getLanguage(): Language { return getCookie('pc-language') === 'en' ? 'en' : 'ru'; }
export function saveTheme(theme: Theme): void { setCookie('pc-theme', theme, 30); }
export function saveLanguage(language: Language): void { setCookie('pc-language', language, 30); }
