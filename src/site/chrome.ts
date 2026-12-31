// Words of the shared header, Sign up menu and footer, in the language on screen (chrome.json).
import words from './chrome.json'
import { shown } from './lang'

export function ct(text: string): string {
  if (shown.value === 'en') return text
  return (words[shown.value] as Record<string, string>)[text] ?? text
}
