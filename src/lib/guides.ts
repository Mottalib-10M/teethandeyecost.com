import type { PageDef } from './guide-types';
import { PAYS, type Pays } from './engine/index';
const mods = import.meta.glob<{ default: PageDef }>(['../content/pages/*/*.ts'], { eager: true });
export const PAGES: PageDef[] = Object.entries(mods).map(([f, m]) => {
  const p = m.default, [dossier, fichier] = f.split('/').slice(-2);
  if (`${dossier}/${fichier}` !== `${p.pays.toLowerCase()}/${p.slug || 'index'}.ts`) throw new Error(`${f}: country or slug does not match the file name`);
  return p;
}).sort((a, b) => PAYS.indexOf(a.pays) - PAYS.indexOf(b.pays) || a.order - b.order);
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
export const pagesDe = (pays: Pays) => PAGES.filter((p) => p.pays === pays);
