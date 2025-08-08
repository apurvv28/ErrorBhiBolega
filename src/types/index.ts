export interface ErrorMapping {
  id: string;
  regex: string;
  en: string;
  hi: string;
  fix: string;
  severity: 'low' | 'medium' | 'high';
  language: string;
}