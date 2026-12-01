import type { Dienst } from './site';

export interface Page {
  slug: string; // pad zonder slashes, bijv. 'funderingsonderzoek' of 'funderingsonderzoek/fase-0-1-2'
  kind: 'dienst' | 'kosten' | 'gids';
  crumb: string; // korte naam voor kruimelpad en kaarten
  title: string; // <title>
  description: string; // meta description
  h1: string;
  lead: string;
  usp?: string[];
  dienst: Dienst; // voorinvulling van het formulier
  // HTML. Gebruik <!--cta--> voor een tussentijdse oproep en <!--todo:tekst--> voor iets dat nog moet worden aangeleverd.
  body: string;
  faq?: { q: string; a: string }[];
  related?: string[];
  updated: string; // JJJJ-MM-DD
  formTitle?: string;
}
