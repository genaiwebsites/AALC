import { firm, people } from '../data/firm';
import { forumGroups } from '../data/forums';
import { insights } from '../data/insights';
import { limits } from '../data/limits';
import { practiceGroups, practices } from '../data/practices';
import { sectors } from '../data/sectors';

export interface SearchItem {
  t: string;
  k: string;
  d: string;
  h: string;
  q: string;
  f?: 1;
}

const officesText = firm.offices
  .map((o) => `${o.city} ${o.lines.join(' ')} ${o.pin} ${o.note}`)
  .join(' ');

const virtualText = firm.virtual;

const pages: SearchItem[] = [
  {
    t: 'Home — Agarwal & Agarwal Law Chambers',
    k: 'Page',
    d: 'Strategic litigation and advisory from chambers in Cuttack and Rourkela since 1992.',
    h: '/',
    q: `home landing main page ${firm.name} ${firm.short} ${firm.email} access to justice 1992 cuttack rourkela`,
    f: 1,
  },
  {
    t: 'About the Chambers',
    k: 'Page',
    d: 'History since 1992 in Rourkela and Cuttack, outlook, four-stage method and guiding principles.',
    h: '/about/',
    q: 'about chambers history vision outlook method 1988 1992 S.C. Agarwal Dilip Abhisek Abhijeet Rourkela Cuttack seal Access to Justice Find the crux Set out a roadmap Draft with care Argue with measure Candour Confidence Independence Rigour',
  },
  {
    t: 'Practice Areas',
    k: 'Page',
    d: 'Fifteen areas of law spanning public law, commerce, resources, employment and IP.',
    h: '/practice-areas/',
    q: `all practice areas 15 ${practiceGroups.map((g) => `${g.id} ${g.note}`).join(' ')}`,
  },
  {
    t: 'Sectors',
    k: 'Page',
    d: 'Eight industries served across Odisha and India, from steel and mining to ports and banking.',
    h: '/sectors/',
    q: `industry sectors ${sectors.map((s) => s.name).join(' ')}`,
  },
  {
    t: 'People — The Advocates',
    k: 'Page',
    d: 'Managing Partner Dilip Kumar Agarwal and Partners Abhisek and Abhijeet Agarwal.',
    h: '/people/',
    q: `team advocates partners lawyers people ${people.map((p) => `${p.name} ${p.role}`).join(' ')}`,
  },
  {
    t: 'Courts and Tribunals',
    k: 'Page',
    d: 'Appellate courts, High Court of Orissa, commercial divisions, NCLT, DRT, ITAT and NGT.',
    h: '/forums/',
    q: `forums courts tribunals appearances ${forumGroups.map((g) => `${g.title} ${g.intro}`).join(' ')}`,
  },
  {
    t: 'Statutory Time Limits',
    k: 'Page',
    d: 'Limitation periods across arbitration, SARFAESI, IBC, GST, income tax, mining and appeals.',
    h: '/time-limits/',
    q: 'time limits limitation deadlines statutory days months filing dates appeals',
  },
  {
    t: 'Insights and Notes',
    k: 'Page',
    d: 'Articles and practical notes on Section 9D, IBC 2026, Labour Codes, shipping and GST.',
    h: '/insights/',
    q: `insights articles blog notes legal updates ${insights.map((i) => i.title).join(' ')}`,
  },
  {
    t: 'Contact the Chambers',
    k: 'Page',
    d: 'Direct lines, Cuttack & Rourkela chambers addresses, email and matter enquiry form.',
    h: '/contact/',
    q: `contact phone telephone email ${firm.email} address office map directions enquiry form conflict check ${officesText} ${virtualText}`,
    f: 1,
  },
  {
    t: 'Disclaimer',
    k: 'Page',
    d: 'Bar Council of India rules, no advertisement or solicitation, no advocate-client relationship, Cuttack jurisdiction.',
    h: '/disclaimer/',
    q: `disclaimer terms conditions Bar Council of India solicitation advertisement no legal advice liability illustrations governing law Cuttack Odisha ${firm.reviewed}`,
  },
  {
    t: 'Privacy Policy',
    k: 'Page',
    d: 'Digital Personal Data Protection Act, 2023 notice, zero tracking cookies and confidentiality.',
    h: '/privacy/',
    q: `privacy policy personal data DPDP Digital Personal Data Protection Act 2023 cookies local storage erasure retention ${firm.email} ${firm.reviewed}`,
  },
];

const featuredPracticeSlugs = new Set(['tender-public-procurement', 'banking-insolvency']);
const featuredSectorSlugs = new Set(['steel-metals', 'mining-minerals']);
const featuredForumIds = new Set(['ohc']);
const featuredLimitIds = new Set(['sar17']);

export const GET = () =>
  Response.json([
    ...pages,
    ...firm.offices.map((o) => ({
      t: `${o.city} Chambers`,
      k: 'Office',
      d: `${o.lines.join(', ')} — PIN ${o.pin}`,
      h: '/contact/',
      q: `office address chamber location map ${o.city} ${o.lines.join(' ')} ${o.pin} ${o.note} ${firm.virtual} ${firm.email}`,
    })),
    ...practices.map((p) => ({
      t: p.name,
      k: 'Practice area',
      d: p.summary,
      h: `/practice-areas/${p.slug}/`,
      q: ['practice area', p.group, p.summary, ...p.intro, ...p.matters, ...p.laws, ...p.qa.flat(), ...p.sectors, ...p.forums].join(' '),
      ...(featuredPracticeSlugs.has(p.slug) ? { f: 1 as const } : {}),
    })),
    ...sectors.map((s) => ({
      t: s.name,
      k: 'Sector',
      d: s.line,
      h: `/sectors/${s.slug}/`,
      q: ['sector industry', s.line, s.plate, ...s.intro, ...s.issues.flat(), s.watch, ...s.practices].join(' '),
      ...(featuredSectorSlugs.has(s.slug) ? { f: 1 as const } : {}),
    })),
    ...people.map((p, idx) => ({
      t: p.name,
      k: p.role,
      d: `${p.phone} · ${p.email}`,
      h: `/people/${p.slug}/`,
      q: ['advocate partner lawyer team people contact', p.role, p.since, p.phone, p.email, p.line, ...p.bio, ...p.facts.flat(), ...p.practice].join(' '),
      ...(idx === 0 ? { f: 1 as const } : {}),
    })),
    ...forumGroups.flatMap((g) =>
      g.items.map((f) => ({
        t: f.name,
        k: f.place,
        d: f.hears,
        h: `/forums/#${f.id}`,
        q: ['court tribunal forum commission authority', g.title, g.intro, f.place, f.hears].join(' '),
        ...(featuredForumIds.has(f.id) ? { f: 1 as const } : {}),
      })),
    ),
    ...limits.map((l) => ({
      t: `${l.step} (${l.time})`,
      k: 'Time limit',
      d: `${l.law} — ${l.extra}`,
      h: `/time-limits/#${l.id}`,
      q: ['time limit limitation deadline statutory filing', l.group, l.time, l.extra, l.law].join(' '),
      ...(featuredLimitIds.has(l.id) ? { f: 1 as const } : {}),
    })),
    ...insights.map((i, idx) => ({
      t: i.title,
      k: 'Insight',
      d: i.dek,
      h: `/insights/${i.slug}/`,
      q: ['insight note article blog analysis', i.date, i.practice, i.dek, ...i.body.flatMap((b) => [b.h, ...b.p]), ...i.check].join(' '),
      ...(idx === 0 ? { f: 1 as const } : {}),
    })),
  ] satisfies SearchItem[]);
