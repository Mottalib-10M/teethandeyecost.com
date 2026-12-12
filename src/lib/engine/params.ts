/** The site's figures, read once from `data/params-2026.json` (built by scripts/data/build-params.py). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
