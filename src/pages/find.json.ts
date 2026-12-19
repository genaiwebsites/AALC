import { people } from '../data/firm';
import { forumGroups } from '../data/forums';
import { insights } from '../data/insights';
import { limits } from '../data/limits';
import { practices } from '../data/practices';
import { sectors } from '../data/sectors';
export const GET = () => Response.json([
  ...practices.map((p) => ({ t: p.name, k: 'Practice area', h: `/practice-areas/${p.slug}/`, q: [p.summary, ...p.matters, ...p.laws].join(' ') })),
  ...sectors.map((s) => ({ t: s.name, k: 'Sector', h: `/sectors/${s.slug}/`, q: [s.line, ...s.issues.flat()].join(' ') })),
  ...people.map((p) => ({ t: p.name, k: p.role, h: `/people/${p.slug}/`, q: p.line })),
  ...insights.map((i) => ({ t: i.title, k: 'Note', h: `/insights/${i.slug}/`, q: i.dek })),
  ...limits.map((l) => ({ t: l.step, k: l.time, h: `/time-limits/#${l.id}`, q: l.law })),
  ...forumGroups.flatMap((g) => g.items).map((f) => ({ t: f.name, k: f.place, h: `/forums/#${f.id}`, q: f.hears })),
  { t: 'Contact the Chambers', k: 'Page', h: '/contact/', q: 'phone email address office map' },
  { t: 'About the Chambers', k: 'Page', h: '/about/', q: 'history vision method' },
]);
