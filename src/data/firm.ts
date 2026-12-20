export const firm = {
  name: 'Agarwal & Agarwal Law Chambers',
  short: 'A & A Law Chambers',
  email: 'aalc.adv@gmail.com',
  url: 'https://aalc.co.in',
  reviewed: '19 December 2026',
  offices: [
    {
      city: 'Cuttack',
      lines: [
        '5CM-839/5, 1st Floor,',
        'Opposite Reliance Smart Point,',
        'Sector 9, CDA,',
        'Cuttack, Odisha – 753014',
      ],
      street: '5CM-839/5, 1st Floor, Opposite Reliance Smart Point, Sector 9, CDA',
      pin: '753014',
      map: 'https://www.google.com/maps/search/?api=1&query=5CM-839%2F5%2C+CDA+Sector+9%2C+Cuttack%2C+Odisha+753014',
      note: 'Cuttack is the seat of the High Court of Orissa. The Cuttack Bench of the National Company Law Tribunal, the Debts Recovery Tribunal and the Income Tax Appellate Tribunal also sit in the city.',
    },
    {
      city: 'Rourkela',
      lines: [
        '112, 1st Floor,',
        'Gyan Aakash,',
        'Kachery Road,',
        'Rourkela, Odisha – 769012',
      ],
      street: '112, 1st Floor, Gyan Aakash, Kachery Road',
      pin: '769012',
      map: 'https://www.google.com/maps/search/?api=1&query=Gyan+Aakash%2C+Kachery+Road%2C+Rourkela%2C+Odisha+769012',
      note: 'Rourkela is where the practice began in 1992. It is a steel city, close to the iron ore belt of Sundargarh and Keonjhar, and home to a large community of contractors and manufacturers.',
    },
  ],
  virtual: 'We also offer legal services virtually in Delhi, Kolkata and Mumbai, and work through associate offices elsewhere in India.',
} as const;

export interface Person {
  slug: string; name: string; role: string; phone: string; email: string; since: string; line: string;
  bio: string[]; practice: string[]; facts: [string, string][];
}

export const people: Person[] = [
  {
    slug: 'dilip-kumar-agarwal', name: 'Dilip Kumar Agarwal', role: 'Managing Partner',
    phone: '+91 94370 34913', email: 'dilipadv_26@rediffmail.com',
    since: 'In independent practice since 1992',
    line: 'Indirect taxation, before judicial and quasi-judicial forums across the country.',
    bio: [
      'Dilip Kumar Agarwal has practised law for more than thirty years. He graduated from Ranchi University, moved to Rourkela in 1988 and read law at Sambalpur University. While still a student he joined the chamber of Mr S.C. Agarwal, Senior Advocate, as a junior.',
      'He began his independent practice in 1992. Since then he has represented clients before judicial and quasi-judicial forums across the country, principally in matters of indirect tax. He has served as Vice-President of the Rourkela Tax Bar Association and has held office in several social service organisations.',
      'He founded Agarwal & Agarwal Law Chambers with his two sons, both practising advocates, and is its Managing Partner. He has advised and appeared for companies and individuals, and has worked with senior counsel in matters reported in the law journals.',
    ],
    practice: ['taxation', 'company-commercial', 'administrative-public-law'],
    facts: [['Education', 'Graduate, Ranchi University; law degree, Sambalpur University'], ['Professional office', 'Former Vice-President, Rourkela Tax Bar Association'], ['Based at', 'Rourkela']],
  },
  {
    slug: 'abhisek-agarwal', name: 'Abhisek Agarwal', role: 'Partner',
    phone: '+91 98619 10876', email: 'abhisekagarwal0406@gmail.com',
    since: 'More than six years in practice',
    line: 'Tender and contractual disputes, arbitration, debt recovery and constitutional matters.',
    bio: [
      'Abhisek Agarwal is a Partner of the Chambers with more than six years in practice. He appears before High Courts, trial courts and tribunals, in contentious and non-contentious matters.',
      'His work centres on tender and contractual disputes, arbitration, litigation before the Debts Recovery Tribunal, family law, company law, service jurisprudence and constitutional matters. He gives particular attention to litigation strategy and statutory interpretation.',
      'He has advised and appeared for companies and individuals, and has worked with senior counsel in matters reported in Supreme Court Cases (SCC) and the Odisha Law Reports (OLR).',
    ],
    practice: ['tender-public-procurement', 'arbitration-adr', 'debt-recovery', 'administrative-public-law', 'service-law', 'family-matrimonial', 'company-commercial'],
    facts: [['Appears before', 'High Courts, trial courts and tribunals'], ['Reported matters', 'Published in SCC and OLR']],
  },
  {
    slug: 'abhijeet-agarwal', name: 'Abhijeet Agarwal', role: 'Partner',
    phone: '+91 90909 05141', email: 'advaagarwal96@gmail.com',
    since: 'More than five years in practice',
    line: 'Intellectual property, taxation, insolvency, labour and tender law.',
    bio: [
      'Abhijeet Agarwal is a Partner of the Chambers with more than five years in practice. He appears regularly before High Courts, subordinate courts and tribunals.',
      'His work covers intellectual property, tender law, taxation, labour law, arbitration, insolvency and company law. It has taken him to Debts Recovery Tribunals, the Income Tax Appellate Tribunal, the National Company Law Tribunal and its Appellate Tribunal, High Courts and the Supreme Court.',
      'He has advised and appeared for companies and individuals, and has worked with senior counsel in matters reported in Supreme Court Cases (SCC), the Odisha Law Reports (OLR) and other journals.',
    ],
    practice: ['intellectual-property', 'taxation', 'banking-insolvency', 'labour-employment', 'tender-public-procurement', 'arbitration-adr', 'company-commercial'],
    facts: [['Appears before', 'Supreme Court, High Courts, NCLT, NCLAT, DRT and ITAT'], ['Reported matters', 'Published in SCC, OLR and other journals']],
  },
];
