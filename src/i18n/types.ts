export type SupportedLocale = 'pt-BR' | 'en' | 'es';

export const LOCALE_OPTIONS: ReadonlyArray<{ code: SupportedLocale; label: string; ariaLabel: string }> = [
  { code: 'pt-BR', label: 'PT', ariaLabel: 'Português (Brasil)' },
  { code: 'en', label: 'EN', ariaLabel: 'English' },
  { code: 'es', label: 'ES', ariaLabel: 'Español' },
];
