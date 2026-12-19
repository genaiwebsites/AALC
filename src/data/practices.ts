export interface Practice {
  slug: string; name: string; group: string; summary: string; intro: string[]; matters: string[]; laws: string[];
  qa: [string, string][]; limits: string[]; forums: string[]; sectors: string[];
}
export const practiceGroups = [
  { id: 'State and public law', note: 'Disputes with government, as bidder, licensee, citizen or employee.' },
  { id: 'Commerce and finance', note: 'Companies, contracts, lenders, borrowers and the tax they pay.' },
  { id: 'Land, resources and energy', note: 'Minerals, power, property and the environment they depend on.' },
  { id: 'Work, family and ideas', note: 'Employment, family matters and intellectual property.' },
];
const G = practiceGroups.map((g) => g.id);

export const practices: Practice[] = [
  {
    slug: 'tender-public-procurement', name: 'Tender and Public Procurement', group: G[0],
    summary: 'Eligibility challenges, pre-bid disqualification, blacklisting orders, contractual breaches and compliance with statutory tendering procedure.',
    intro: [
      'A public tender is a commercial contest conducted under public law. The authority may choose its terms, but it must apply them as written, to everyone, and for reasons it can defend. We advise and represent bidders and contracting parties when that does not happen.',
      'These matters move quickly. Once a contract is signed and work begins, a court will hesitate to disturb it. The first few days are usually spent on the tender document, the evaluation record and the question of whether a representation, a writ petition or arbitration is the right course.',
    ],
    matters: ['Restrictive or unclear eligibility conditions', 'Technical disqualification and bid rejection', 'Blacklisting, debarment and holiday listing', 'Forfeiture of earnest money and invocation of bank guarantees', 'Cancellation of a tender after opening of bids', 'Termination, price variation and final bill disputes'],
    laws: ['Constitution of India, Articles 14, 19(1)(g) and 226', 'General Financial Rules, 2017', 'Odisha General Financial Rules and OPWD Code', 'Indian Contract Act, 1872', 'Arbitration and Conciliation Act, 1996'],
    qa: [
      ['When will a High Court interfere in a tender?', 'Review is limited. The court looks at how the decision was made: whether it was arbitrary, biased, mala fide or contrary to the tender’s own terms, and whether the public interest is affected. It does not re-mark the bids. Tata Cellular v Union of India and Jagdish Mandal v State of Orissa remain the starting points.'],
      ['Can an authority blacklist a contractor without a hearing?', 'No. The Supreme Court has repeatedly required a show cause notice that specifically states blacklisting is proposed, a real opportunity to answer, and a reasoned and proportionate order. An order that goes beyond its own notice can be set aside.'],
      ['Does challenging a tender stop the work?', 'Not by itself. An interim order is needed, and a late petition makes one much harder to obtain.'],
    ],
    limits: ['writ', 's34', 'slp'], forums: ['ohc', 'sci', 'arb', 'comm'], sectors: ['infrastructure-construction', 'public-sector', 'mining-minerals', 'manufacturing-msme'],
  },
  {
    slug: 'administrative-public-law', name: 'Administrative and Public Law', group: G[0],
    summary: 'The extraordinary jurisdiction of the High Courts under Articles 226 and 227: judicial review, fundamental rights, and challenges to arbitrary or ultra vires decisions.',
    intro: [
      'Government decisions affect licences, land, benefits and livelihoods. The Constitution gives the High Court power to examine whether a decision was lawful, fairly made and within the authority’s powers. We act in writ petitions under Articles 226 and 227 and in the appeals that follow.',
      'A writ petition is decided largely on affidavits and documents. The work lies in finding the precise legal fault in the decision, and in showing that no adequate alternative remedy has been passed over.',
    ],
    matters: ['Judicial review of administrative and regulatory orders', 'Enforcement of fundamental rights', 'Refusal, suspension or cancellation of licences', 'Breach of natural justice', 'Challenges to rules, notifications and delegated legislation', 'Supervisory jurisdiction over tribunals under Article 227'],
    laws: ['Constitution of India, Articles 14, 19, 21, 226, 227 and 300A', 'Right to Information Act, 2005', 'Odisha Right to Public Services Act, 2012', 'General Clauses Act, 1897'],
    qa: [
      ['Can I file a writ if there is an appeal available?', 'Usually the appeal must be used first. The recognised exceptions are breach of fundamental rights, breach of natural justice, an order made wholly without jurisdiction, and a challenge to the validity of the law itself.'],
      ['Is there a time limit for a writ petition?', 'No fixed period applies, but the court expects an explanation for delay and may refuse relief where others have acted on the decision.'],
      ['What is the difference between Articles 226 and 227?', 'Article 226 is the power to issue writs against public authorities. Article 227 is the High Court’s supervision over courts and tribunals in its territory, and it is used sparingly to correct serious errors of jurisdiction.'],
    ],
    limits: ['writ', 'slp'], forums: ['ohc', 'sci'], sectors: ['public-sector', 'education', 'healthcare-pharma', 'mining-minerals'],
  },
  {
    slug: 'service-law', name: 'Service Law', group: G[0],
    summary: 'Wrongful termination, promotion, disciplinary proceedings, pension and matters under Article 311 for employees and government servants.',
    intro: [
      'Public employment is governed by the Constitution and by service rules, and not by contract alone. We represent employees and government servants in disputes over appointment, seniority, promotion, discipline and retirement benefits.',
      'In Odisha, service disputes of State employees have gone directly to the High Court since the Odisha Administrative Tribunal was abolished in 2019. Central Government employees still begin at the Central Administrative Tribunal, which has a Bench at Cuttack.',
    ],
    matters: ['Dismissal, removal and compulsory retirement', 'Suspension and departmental inquiry', 'Promotion, seniority and pay fixation', 'Pension, gratuity and other retirement dues', 'Regularisation and recruitment disputes', 'Transfer and adverse remarks'],
    laws: ['Constitution of India, Articles 14, 16, 309 and 311', 'Odisha Civil Services (Classification, Control and Appeal) Rules, 1962', 'Odisha Civil Services (Pension) Rules, 1992', 'Administrative Tribunals Act, 1985'],
    qa: [
      ['What does Article 311 protect?', 'A civil servant cannot be dismissed, removed or reduced in rank without an inquiry in which they are told the charges and given a reasonable opportunity to be heard. The exceptions in the second proviso are narrow and must be justified.'],
      ['Can pension be withheld while proceedings are pending?', 'Pension is property and not a favour. It can be withheld or reduced only under a rule that permits it.'],
      ['Will a court re-hear the disciplinary case?', 'No. It examines whether the inquiry was fair, whether there was some evidence for the finding, and whether the punishment is shockingly disproportionate.'],
    ],
    limits: ['cat', 'writ', 'slp'], forums: ['ohc', 'cat', 'sci'], sectors: ['public-sector', 'education'],
  },
  {
    slug: 'company-commercial', name: 'Company and Commercial Law', group: G[1],
    summary: 'Incorporation, shareholder agreements, board governance, restructuring and regulatory compliance, with commercial contracts and corporate litigation.',
    intro: [
      'We advise companies and their promoters from incorporation onward, and represent them when relationships break down. The same understanding serves both tasks: a shareholder agreement is better drafted by someone who has argued over one.',
      'Our work covers drafting and negotiating commercial contracts, governance and compliance under the Companies Act, 2013, and litigation before the National Company Law Tribunal and commercial courts.',
    ],
    matters: ['Incorporation and shareholder agreements', 'Board governance and statutory compliance', 'Oppression and mismanagement petitions', 'Mergers, demergers and restructuring', 'Supply, distribution, agency and services contracts', 'Commercial suits and injunctions'],
    laws: ['Companies Act, 2013', 'Indian Contract Act, 1872', 'Specific Relief Act, 1963', 'Commercial Courts Act, 2015', 'Limited Liability Partnership Act, 2008'],
    qa: [
      ['Must I mediate before filing a commercial suit?', 'Yes, unless the suit contemplates urgent interim relief. Section 12A of the Commercial Courts Act, 2015 makes pre-institution mediation mandatory, and a suit filed without it can be rejected.'],
      ['Who can complain of oppression and mismanagement?', 'In a company with share capital, broadly one hundred members or one-tenth of the members, or holders of one-tenth of the issued share capital. The Tribunal can waive the threshold in a proper case.'],
      ['Is an unstamped agreement useless?', 'No. The defect can be cured by paying duty and penalty, but an unstamped document cannot be acted upon until that is done.'],
    ],
    limits: ['ws', 'comapp', 'co421'], forums: ['nclt', 'nclat', 'comm', 'ohc'], sectors: ['manufacturing-msme', 'technology-startups', 'steel-metals', 'banking-finance'],
  },
  {
    slug: 'banking-insolvency', name: 'Banking, Finance and Insolvency', group: G[1],
    summary: 'Banking disputes, SARFAESI proceedings, loan restructuring and insolvency resolution for lenders, borrowers, banks and financial institutions.',
    intro: [
      'We act for lenders and for borrowers. That gives us a practical sense of what each side can prove, what it fears and where a settlement may lie.',
      'The Insolvency and Bankruptcy Code was substantially amended in 2026, with most changes in force from 26 May 2026. Admission of a financial creditor’s application, withdrawal, plan approval and liquidation all work differently now, and older advice should be checked against the new text.',
    ],
    matters: ['Corporate insolvency applications and defence', 'Claims before the resolution professional', 'Committee of creditors and resolution plan disputes', 'Personal guarantor proceedings', 'Loan restructuring and one-time settlement', 'Avoidance transactions and liquidation'],
    laws: ['Insolvency and Bankruptcy Code, 2016, as amended in 2026', 'SARFAESI Act, 2002', 'Recovery of Debts and Bankruptcy Act, 1993', 'Banking Regulation Act, 1949', 'Reserve Bank of India directions'],
    qa: [
      ['Can the Tribunal still refuse to admit a proved default?', 'The scope is now very narrow. After the 2026 amendment, an application by a financial creditor must be admitted if default has occurred, the application is complete and no disciplinary proceeding is pending against the proposed professional.'],
      ['What can an operational creditor do about an unpaid invoice?', 'It must first serve a demand notice. If the debtor shows a genuine dispute that existed before the notice, the insolvency route is closed and the claim belongs in a court or arbitration.'],
      ['Does insolvency of the company release the guarantor?', 'No. Approval of a resolution plan does not by itself discharge a personal or corporate guarantor.'],
    ],
    limits: ['ibc8', 'ibc61', 'sar17', 'sar18'], forums: ['nclt', 'nclat', 'drt', 'drat', 'ohc'], sectors: ['banking-finance', 'steel-metals', 'infrastructure-construction', 'power-energy'],
  },
  {
    slug: 'debt-recovery', name: 'Debt Recovery (DRT)', group: G[1],
    summary: 'Loan defaults, SARFAESI measures, recovery certificates and restructuring disputes before the Debts Recovery Tribunal and its Appellate Tribunal.',
    intro: [
      'We appear before the Debts Recovery Tribunal and the Appellate Tribunal for banks, non-banking financial companies, financial institutions and borrowers.',
      'SARFAESI allows a secured creditor to enforce its security without first going to court. The borrower’s protection is a short and strict procedure. Most of these cases turn on dates, notices and valuation, so the papers matter more than the argument.',
    ],
    matters: ['Recovery applications and written defences', 'Challenges to possession and auction notices', 'Valuation, reserve price and sale disputes', 'Recovery certificates and execution', 'Third-party and tenant claims over secured assets', 'Appeals and pre-deposit applications'],
    laws: ['SARFAESI Act, 2002', 'Security Interest (Enforcement) Rules, 2002', 'Recovery of Debts and Bankruptcy Act, 1993', 'Negotiable Instruments Act, 1881'],
    qa: [
      ['I have received a notice under section 13(2). What happens next?', 'You have sixty days to pay or to object in writing. The lender must consider an objection and reply with reasons within fifteen days. If the debt is not cleared, it may take possession or other measures under section 13(4).'],
      ['Can a borrower go straight to the High Court?', 'The Supreme Court has discouraged it, because the Tribunal is the remedy the statute provides. Exceptions exist, but they are rare.'],
      ['Until when can a borrower redeem the property?', 'Until the auction notice is published. The Supreme Court confirmed that reading of section 13(8), as amended in 2016, in M. Rajendran v KPK Oils and Proteins (September 2025).'],
    ],
    limits: ['sar13', 'sar17', 'sar18', 'ni'], forums: ['drt', 'drat', 'ohc'], sectors: ['banking-finance', 'manufacturing-msme', 'real-estate'],
  },
  {
    slug: 'taxation', name: 'Taxation', group: G[1],
    summary: 'Direct and indirect tax, including GST, customs and excise: assessments, audits, adjudication and appeals before authorities and tribunals.',
    intro: [
      'Indirect tax is where this practice began. The Managing Partner has appeared in these matters since 1992, through sales tax, VAT, central excise, service tax and now GST.',
      'We advise on classification, credit and compliance, and represent assessees from the first notice through to the High Court. Two changes deserve attention: the GST Appellate Tribunal is now functioning, and the Income-tax Act, 2025 applies from 1 April 2026.',
    ],
    matters: ['GST audit, scrutiny and show cause notices', 'Input tax credit denial and reversal', 'Classification and valuation disputes', 'Detention of goods, e-way bill and refund matters', 'Income tax assessment, reassessment and penalty', 'Customs, and excise or service tax matters from before GST'],
    laws: ['Central and Odisha Goods and Services Tax Acts, 2017', 'Income-tax Act, 2025, and the 1961 Act for earlier years', 'Customs Act, 1962', 'Central Excise Act, 1944', 'Odisha Value Added Tax Act, 2004, for past periods'],
    qa: [
      ['Is it too late to appeal an old GST order?', 'For orders communicated before 1 May 2026, the time to approach the Tribunal was extended to 31 July 2026. Whether later delay can still be condoned under section 112(6) is argued both ways, so it needs prompt advice on the dates.'],
      ['Which income tax law applies to my case?', 'Proceedings for tax years beginning before 1 April 2026 continue under the Income-tax Act, 1961. The 2025 Act governs later years.'],
      ['How much must be deposited to appeal under GST?', 'The admitted amount in full, and ten per cent of the disputed tax at the first appeal. A further ten per cent is needed before the Tribunal, subject to statutory caps.'],
    ],
    limits: ['gst107', 'gst112', 'cita', 'itat', 'cus'], forums: ['gstat', 'itat', 'cestat', 'ohc', 'sci'], sectors: ['steel-metals', 'mining-minerals', 'manufacturing-msme', 'maritime-ports-shipping'],
  },
  {
    slug: 'arbitration-adr', name: 'Arbitration and Dispute Resolution', group: G[1],
    summary: 'Institutional and ad hoc arbitration: drafting clauses, appointing arbitrators, interim relief, and enforcing or challenging awards.',
    intro: [
      'We act at each stage of an arbitration: the clause, the appointment, interim protection, the hearing, and the court proceedings that follow an award.',
      'A good deal is settled before the first hearing. Seat, number of arbitrators, the appointing authority and the notice procedure all shape the outcome, and a defective clause can cost a party a year.',
    ],
    matters: ['Drafting and review of dispute resolution clauses', 'Appointment of arbitrators under section 11', 'Interim measures under sections 9 and 17', 'Conduct of institutional and ad hoc arbitration', 'Setting aside and enforcement of awards', 'Mediation and negotiated settlement'],
    laws: ['Arbitration and Conciliation Act, 1996', 'Mediation Act, 2023', 'Commercial Courts Act, 2015', 'MSMED Act, 2006, section 18'],
    qa: [
      ['Can a court change an award instead of setting it aside?', 'To a limited extent. In Gayatri Balasamy v ISG Novasoft (2025) a Constitution Bench held, by four to one, that a court may sever an invalid part, correct clear errors on the face of the record and in some cases adjust post-award interest.'],
      ['Can one party appoint the sole arbitrator?', 'Not if it has an interest in the outcome. In CORE v ECI-SPIC-SMO-MCML (2024) a Constitution Bench held that one-sided appointment clauses in public-private contracts offend equality under Article 14.'],
      ['Does challenging an award stop its enforcement?', 'No. A separate application for stay is required, and the court will ordinarily ask for security.'],
    ],
    limits: ['s34', 'comapp', 'ws'], forums: ['arb', 'comm', 'ohc', 'msefc'], sectors: ['infrastructure-construction', 'steel-metals', 'maritime-ports-shipping', 'manufacturing-msme'],
  },
  {
    slug: 'mining-laws', name: 'Mining Laws', group: G[2],
    summary: 'Advice across the mining value chain: exploration, extraction, lease grants, approvals, royalty, environmental compliance and dispute resolution.',
    intro: [
      'Odisha’s economy rests heavily on iron ore, bauxite, chromite, manganese and coal. We advise mining companies, leaseholders, contractors and others on the rules that govern them, from the grant of a lease to its closure.',
      'Mineral taxation changed twice in two years. The Supreme Court held in 2024 that States may tax mineral rights. Parliament then inserted section 9D into the MMDR Act, in force from 22 August 2026, which bars such levies except on conditions the Centre prescribes.',
    ],
    matters: ['Auction, grant, transfer and lapse of leases', 'Royalty, dead rent, premium and District Mineral Foundation dues', 'Minor mineral and sand quarry tenders', 'Demands for illegal or excess extraction', 'Transit permits, seizure and compounding', 'Forest, environment and surface rights approvals'],
    laws: ['Mines and Minerals (Development and Regulation) Act, 1957', 'Odisha Minor Mineral Concession Rules, 2016', 'Mineral (Auction) Rules, 2015', 'Van (Sanrakshan Evam Samvardhan) Adhiniyam, 1980', 'Occupational Safety, Health and Working Conditions Code, 2020'],
    qa: [
      ['Can the State still recover its mineral tax?', 'Under section 9D, a State levy on mineral rights that had not been deposited or recovered before commencement is deemed invalid. Amounts already paid are not refundable. The amendment has been challenged in the Supreme Court, so the position should be checked.'],
      ['Is royalty a tax?', 'No. A nine-judge Bench held by eight to one in Mineral Area Development Authority v Steel Authority of India (2024) that royalty is a contractual consideration paid by the lessee.'],
      ['What can be done about an order of the State on a major mineral lease?', 'A revision lies to the Central Government under section 30 of the MMDR Act. A writ petition may be appropriate where the order is without jurisdiction or unfairly made.'],
    ],
    limits: ['mcr', 'ngt16', 'writ'], forums: ['ohc', 'ngt', 'sci'], sectors: ['mining-minerals', 'steel-metals', 'power-energy'],
  },
  {
    slug: 'electricity-laws', name: 'Electricity Laws', group: G[2],
    summary: 'Generation, transmission, distribution, trading and regulatory compliance, with tariff and licensing proceedings before electricity commissions.',
    intro: [
      'We assist generators, distribution companies, traders, industries and consumers with the Electricity Act, 2003 and the regulations made under it.',
      'For energy-intensive industry in Odisha, power is often the largest controllable cost. Open access, captive status, cross-subsidy surcharge and tariff category can each decide whether a plant is viable.',
    ],
    matters: ['Tariff petitions and true-up proceedings', 'Power purchase agreement disputes', 'Captive generation status and group captive structures', 'Open access, wheeling and surcharge', 'Assessment for unauthorised use', 'Licensing and consumer grievance matters'],
    laws: ['Electricity Act, 2003', 'Electricity Rules, 2005, as amended in 2026', 'OERC regulations and supply code', 'Electricity (Rights of Consumers) Rules, 2020'],
    qa: [
      ['Who decides a dispute between a generator and a distribution company?', 'The State Commission, under section 86(1)(f) of the Act. It may decide the dispute itself or refer it to arbitration.'],
      ['What makes a plant captive?', 'Under Rule 3, the captive users must broadly hold at least 26 per cent of the ownership and consume at least 51 per cent of the power generated in the year. The rule was amended in March 2026, so group arrangements should be tested against the current text.'],
      ['Can I challenge an assessment for unauthorised use?', 'Yes. You may object to the provisional assessment, and appeal a final order within thirty days after depositing half the assessed amount.'],
    ],
    limits: ['apt', 'writ'], forums: ['oerc', 'aptel', 'ohc'], sectors: ['power-energy', 'steel-metals', 'manufacturing-msme'],
  },
  {
    slug: 'environmental-energy', name: 'Environment and Energy', group: G[2],
    summary: 'Environmental clearances, pollution control, sustainability regulation, renewable energy projects and natural resource management.',
    intro: [
      'Clearances are easier to defend when they are properly obtained. We advise on environmental, forest and pollution control approvals, and represent clients before regulators and the National Green Tribunal.',
      'The questions are increasingly financial. Environmental compensation, restoration cost and interruption of operations can exceed the original penalty many times over.',
    ],
    matters: ['Environmental and forest clearance advice', 'Consent to establish and to operate', 'Closure directions and show cause notices', 'Environmental compensation', 'Hazardous waste and fly ash compliance', 'Renewable energy project documentation'],
    laws: ['Environment (Protection) Act, 1986, and the EIA Notification, 2006', 'Water Act, 1974, and Air Act, 1981', 'Van (Sanrakshan Evam Samvardhan) Adhiniyam, 1980', 'National Green Tribunal Act, 2010', 'Forest Rights Act, 2006'],
    qa: [
      ['Who can appeal against an environmental clearance?', 'Any person aggrieved, which the Tribunal reads broadly. The appeal must be filed within thirty days, with up to sixty more on sufficient cause.'],
      ['Can the pollution control board close a unit without notice?', 'Directions ordinarily require notice and an opportunity to object. The board may act at once in a case of grave injury, but must record its reasons.'],
      ['Where are Odisha’s NGT matters heard?', 'By the Eastern Zone Bench at Kolkata.'],
    ],
    limits: ['ngt16', 'ngt14'], forums: ['ngt', 'ohc', 'sci'], sectors: ['mining-minerals', 'power-energy', 'steel-metals', 'maritime-ports-shipping'],
  },
  {
    slug: 'real-estate-infrastructure', name: 'Real Estate, Infrastructure and Land', group: G[2],
    summary: 'Property transactions, title due diligence, development agreements, land acquisition and compensation, and disputes before RERA and civil courts.',
    intro: [
      'Land in Odisha carries its history with it: survey settlements, tenancy laws, ceiling proceedings, government leases and scheduled area restrictions. Title work has to account for all of them.',
      'We advise on acquisition, development and infrastructure projects, and represent landowners, developers and purchasers when disputes arise.',
    ],
    matters: ['Title investigation and due diligence', 'Sale, lease and joint development agreements', 'Land acquisition and compensation', 'National highway compensation and arbitration', 'RERA registration, complaints and appeals', 'Partition, possession and specific performance suits'],
    laws: ['Transfer of Property Act, 1882', 'Real Estate (Regulation and Development) Act, 2016', 'RFCTLARR Act, 2013', 'Odisha Land Reforms Act, 1960', 'Odisha Government Land Settlement Act, 1962', 'National Highways Act, 1956'],
    qa: [
      ['Can land held by a member of a Scheduled Tribe be bought by someone who is not?', 'Transfer is heavily restricted. The Odisha Land Reforms Act requires prior permission in general areas, and Regulation 2 of 1956 governs scheduled areas more strictly still. A transfer in breach can be undone.'],
      ['How is highway land compensation disputed?', 'By arbitration before the authority appointed under section 3G of the National Highways Act. Its award can then be challenged under the Arbitration and Conciliation Act.'],
      ['What can a buyer claim if possession is late?', 'Under section 18 of the RERA Act, a buyer may withdraw with a refund and interest, or stay in the project and claim interest for every month of delay.'],
    ],
    limits: ['rera44', 'larr', 's34'], forums: ['rera', 'comm', 'ohc'], sectors: ['real-estate', 'infrastructure-construction', 'public-sector'],
  },
  {
    slug: 'labour-employment', name: 'Labour and Employment', group: G[3],
    summary: 'Employment contracts, workplace policy, discipline, industrial disputes, retrenchment and statutory compliance, including POSH.',
    intro: [
      'We advise employers and employees. The aim for both is a decision that is fair when it is taken and will stand up if it is examined later.',
      'The four Labour Codes came into force on 21 November 2025, replacing twenty-nine central laws. Central rules were notified on 8 May 2026. Many establishments in Odisha answer to the State Government, so the status of the State’s own rules should be confirmed for each obligation.',
    ],
    matters: ['Employment contracts, policies and standing orders', 'Wage structure under the new definition', 'Disciplinary inquiry and termination', 'Retrenchment, lay-off and closure', 'Contract labour and principal employer liability', 'POSH policy, committees and inquiries'],
    laws: ['Code on Wages, 2019', 'Industrial Relations Code, 2020', 'Code on Social Security, 2020', 'Occupational Safety, Health and Working Conditions Code, 2020', 'POSH Act, 2013'],
    qa: [
      ['What is the fifty per cent wage rule?', 'Certain payments, such as house rent allowance and conveyance, are excluded from wages. If the exclusions together exceed half of total remuneration, the excess is added back and counts as wages for provident fund, gratuity and other benefits.'],
      ['Do fixed-term employees receive gratuity?', 'Yes. Under the Code on Social Security they are eligible in proportion to their service, without completing five years.'],
      ['Who must constitute an Internal Committee?', 'Every workplace with ten or more employees. Smaller workplaces fall under the Local Committee of the district.'],
    ],
    limits: ['posh', 'writ'], forums: ['lab', 'ohc'], sectors: ['manufacturing-msme', 'steel-metals', 'mining-minerals', 'healthcare-pharma'],
  },
  {
    slug: 'family-matrimonial', name: 'Family and Matrimonial', group: G[3],
    summary: 'Divorce, judicial separation, guardianship, custody, maintenance and domestic violence proceedings, handled with discretion.',
    intro: [
      'These are the most personal matters we handle. We explain the law plainly, keep the record measured and protect the client’s privacy and dignity throughout.',
      'Where agreement is possible, it is usually better for everyone, and particularly for children. Where it is not, we prepare the case thoroughly and move it forward.',
    ],
    matters: ['Divorce by mutual consent and on contested grounds', 'Judicial separation and annulment', 'Custody, visitation and guardianship', 'Maintenance and permanent alimony', 'Protection and residence orders', 'Settlement agreements and mediation'],
    laws: ['Hindu Marriage Act, 1955', 'Special Marriage Act, 1954', 'Guardians and Wards Act, 1890', 'Protection of Women from Domestic Violence Act, 2005', 'Bharatiya Nagarik Suraksha Sanhita, 2023, section 144'],
    qa: [
      ['How long does divorce by mutual consent take?', 'The Hindu Marriage Act provides for six months between the two motions. The court may waive this where settlement is complete and there is no prospect of reconciliation.'],
      ['How does a court decide custody?', 'The welfare of the child is the paramount consideration. It outweighs the legal rights of either parent.'],
      ['Where is a maintenance application now made?', 'Section 144 of the Bharatiya Nagarik Suraksha Sanhita, 2023 has replaced section 125 of the old Code. Maintenance can also be sought under personal law and the Domestic Violence Act.'],
    ],
    limits: [], forums: ['fam', 'ohc', 'sci'], sectors: [],
  },
  {
    slug: 'intellectual-property', name: 'Intellectual Property', group: G[3],
    summary: 'Trade marks, copyright, patents and trade secrets: registration, enforcement, infringement disputes and licensing.',
    intro: [
      'We help businesses protect names, designs, works and know-how, and act when they are copied. The work covers registration, opposition, licensing and litigation.',
      'Protection is cheaper than recovery. A search before a name is adopted, and an application filed early, can avoid a dispute later.',
    ],
    matters: ['Trade mark search, filing and opposition', 'Infringement and passing off', 'Copyright registration and licensing', 'Patent and design advice', 'Trade secret and confidentiality agreements', 'Geographical indications and authorised users'],
    laws: ['Trade Marks Act, 1999', 'Copyright Act, 1957', 'Patents Act, 1970', 'Designs Act, 2000', 'Geographical Indications of Goods Act, 1999'],
    qa: [
      ['Can an unregistered mark be protected?', 'Yes, through an action for passing off. The owner must prove goodwill, misrepresentation and damage, which is harder and costlier than relying on a registration.'],
      ['How long does registration last?', 'Ten years from the date of application for a trade mark, renewable indefinitely. A patent lasts twenty years from filing and cannot be renewed.'],
      ['What does a geographical indication protect?', 'A name tied to a place and its craft or produce. Several Odisha products are registered, among them Cuttack’s silver filigree.'],
    ],
    limits: ['tm21', 'tmcs', 'ws'], forums: ['tmr', 'comm', 'ohc'], sectors: ['technology-startups', 'manufacturing-msme', 'healthcare-pharma'],
  },
];
export const practiceBySlug = Object.fromEntries(practices.map((p) => [p.slug, p]));
