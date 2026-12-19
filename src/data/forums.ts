export interface Forum { id: string; name: string; place: string; hears: string }
export const forumGroups: { title: string; intro: string; items: Forum[] }[] = [
  {
    title: 'Constitutional courts', intro: 'Where State action is reviewed and questions of law are settled.',
    items: [
      { id: 'sci', name: 'Supreme Court of India', place: 'New Delhi', hears: 'Special leave petitions under Article 136, statutory appeals, and writ petitions under Article 32.' },
      { id: 'ohc', name: 'High Court of Orissa', place: 'Cuttack', hears: 'Writ petitions under Articles 226 and 227, civil and criminal appeals, arbitration and admiralty matters. Service disputes of State employees have come here since the Odisha Administrative Tribunal was abolished in 2019.' },
    ],
  },
  {
    title: 'Company, insolvency and debt', intro: 'Where control of a company, or its debt, is decided.',
    items: [
      { id: 'nclt', name: 'National Company Law Tribunal, Cuttack Bench', place: 'Cuttack', hears: 'Insolvency applications, oppression and mismanagement, mergers and restructuring for companies in Odisha and Chhattisgarh.' },
      { id: 'nclat', name: 'National Company Law Appellate Tribunal', place: 'New Delhi', hears: 'Appeals from the National Company Law Tribunal.' },
      { id: 'drt', name: 'Debts Recovery Tribunal, Cuttack', place: 'Cuttack', hears: 'Recovery applications by banks and financial institutions, and challenges by borrowers to SARFAESI measures.' },
      { id: 'drat', name: 'Debts Recovery Appellate Tribunal', place: 'Kolkata', hears: 'Appeals from the Debts Recovery Tribunal at Cuttack.' },
    ],
  },
  {
    title: 'Tax', intro: 'Where assessments and demands are tested on fact and law.',
    items: [
      { id: 'gstat', name: 'GST Appellate Tribunal, Odisha State Bench', place: 'Cuttack', hears: 'Second appeals against orders of the first appellate authority under the CGST and Odisha GST Acts.' },
      { id: 'itat', name: 'Income Tax Appellate Tribunal, Cuttack Bench', place: 'Cuttack', hears: 'Appeals against orders of the Commissioner of Income-tax (Appeals). It is the final authority on fact.' },
      { id: 'cestat', name: 'Customs, Excise and Service Tax Appellate Tribunal', place: 'Kolkata', hears: 'Customs appeals, and excise and service tax matters from before GST.' },
    ],
  },
  {
    title: 'Energy, environment and land', intro: 'Where projects are licensed, priced and held to their conditions.',
    items: [
      { id: 'oerc', name: 'Odisha Electricity Regulatory Commission', place: 'Bhubaneswar', hears: 'Tariff, licensing, open access, and disputes between licensees and generating companies.' },
      { id: 'aptel', name: 'Appellate Tribunal for Electricity', place: 'New Delhi', hears: 'Appeals from the State and Central electricity regulatory commissions.' },
      { id: 'ngt', name: 'National Green Tribunal, Eastern Zone Bench', place: 'Kolkata', hears: 'Environmental clearance appeals, compensation and substantial questions relating to the environment.' },
      { id: 'rera', name: 'Odisha Real Estate Regulatory Authority', place: 'Bhubaneswar', hears: 'Complaints by allottees and promoters. Appeals go to the Odisha Real Estate Appellate Tribunal.' },
    ],
  },
  {
    title: 'Civil, commercial and employment', intro: 'Where evidence is led and most disputes begin.',
    items: [
      { id: 'comm', name: 'Commercial and district courts', place: 'Across Odisha', hears: 'Commercial suits, civil suits, execution, and applications under the Arbitration and Conciliation Act.' },
      { id: 'arb', name: 'Arbitral tribunals', place: 'Institutional and ad hoc', hears: 'Construction, supply, works and commercial contract disputes referred by agreement.' },
      { id: 'msefc', name: 'Micro and Small Enterprises Facilitation Council', place: 'Odisha', hears: 'Delayed payment references by micro and small suppliers under the MSMED Act, 2006.' },
      { id: 'lab', name: 'Labour courts and industrial tribunals', place: 'Odisha', hears: 'Dismissal, retrenchment, conditions of service and collective disputes.' },
      { id: 'cat', name: 'Central Administrative Tribunal, Cuttack Bench', place: 'Cuttack', hears: 'Service matters of Central Government employees.' },
      { id: 'fam', name: 'Family courts', place: 'Across Odisha', hears: 'Divorce, judicial separation, maintenance, custody and guardianship.' },
      { id: 'tmr', name: 'Trade Marks Registry', place: 'Kolkata', hears: 'Trade mark examination, opposition and rectification for applicants in Odisha.' },
    ],
  },
];
export const forums: Record<string, Forum> = Object.fromEntries(forumGroups.flatMap((g) => g.items).map((f) => [f.id, f]));
