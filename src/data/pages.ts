import { fundering } from './content/fundering';
import { vocht } from './content/vocht';
import { kosten } from './content/kosten';
import { gidsen } from './content/gidsen';
import type { Page } from './types';

export const allPages: Page[] = [...fundering, ...vocht, ...kosten, ...gidsen];
export const byKind = (k: Page['kind']) => allPages.filter((p) => p.kind === k);
