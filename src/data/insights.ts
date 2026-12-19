export interface Insight {
  slug: string; title: string; dek: string; date: string; practice: string; minutes: number;
  body: { h: string; p: string[] }[]; check: string[]; sources: [string, string][];
}
export const insights: Insight[] = [
  {
    slug: 'section-9d-state-mineral-levies', title: 'Section 9D and the State’s power to tax minerals',
    dek: 'Two years after a nine-judge Bench let States tax mineral rights, Parliament has taken most of that power back. What it means for leaseholders and ore buyers in Odisha.',
    date: '2026-12-19', practice: 'mining-laws', minutes: 4,
    body: [
      { h: 'What the Court decided', p: ['On 25 July 2024, in Mineral Area Development Authority v Steel Authority of India, the Supreme Court held by eight to one that royalty is not a tax, and that States may tax mineral rights and mineral-bearing land. A later order allowed States to recover dues from 1 April 2005, in instalments spread over twelve years from 1 April 2026.', 'For mineral-rich States the sums were very large. For lessees they arrived on top of royalty, premium and foundation contributions already built into their prices.'] },
      { h: 'What Parliament did', p: ['The Mines and Minerals (Development and Regulation) Amendment Act, 2026 received assent on 17 August 2026 and came into force on 22 August. It inserts section 9D into the 1957 Act. A State may no longer impose a tax, cess or other levy on mineral rights or mineral-bearing land, however it is measured, except on conditions the Central Government prescribes.', 'The section also reaches back. A State levy that had not been deposited or recovered before commencement is deemed invalid for all time. One that had been paid is not refundable.'] },
      { h: 'Why timing now matters so much', p: ['Two lessees who owed the same amount may be in quite different positions, depending only on whether one had already paid. Payments made under protest, amounts held in deposit and sums adjusted against other dues will need individual attention.', 'Buyers are affected too. Many ore and raising contracts pass statutory levies on to the purchaser. If the levy has gone, the question is who keeps the money that was collected for it.'] },
      { h: 'What is still open', p: ['The amendment has been challenged in the Supreme Court. Until that is decided, the prudent course is to preserve every position: keep challan records, reserve rights in correspondence, and avoid concessions about past liability.'] },
    ],
    check: ['Whether any State levy was deposited, recovered or adjusted before 22 August 2026', 'Pass-through and change in law clauses in supply contracts', 'Pending demands, and the dates by which each must be answered'],
    sources: [['Supreme Court of India, 2024 INSC 554', 'https://indiankanoon.org/doc/179331686/'], ['Press Information Bureau factsheet on the 2026 Act', 'https://www.pib.gov.in/FactsheetDetails.aspx?id=150952&NoteId=150952&ModuleId=16&reg=48&lang=2'], ['The Bar Bulletin, on the assent', 'https://thebarbulletin.com/mines-minerals-amendment-act-2026-mineral-levy-restrictions/']],
  },
  {
    slug: 'insolvency-after-26-may-2026', title: 'The insolvency code after 26 May 2026',
    dek: 'Admission is close to automatic, secured creditors have fourteen days to choose, and the liquidator can no longer be the resolution professional.',
    date: '2026-12-19', practice: 'banking-insolvency', minutes: 5,
    body: [
      { h: 'Admission', p: ['A financial creditor’s application must now be admitted if a default has occurred, the application is complete and no disciplinary proceeding is pending against the proposed professional. The amended section says that no other ground is to be considered. The Tribunal has fourteen days, and must allow seven days to cure a defect before rejecting.', 'A corporate debtor that hoped to argue its wider circumstances at this stage will find little room to do so. The time for that conversation is before the application is filed.'] },
      { h: 'Plans and dissent', p: ['A dissenting financial creditor is no longer assured of liquidation value. The floor is now the lower of two figures: what it would receive in liquidation, and its share of the plan amount if distributed in the statutory order.', 'The clean slate principle is written into the Code. Claims from before approval that the plan does not preserve are extinguished, including pending assessments. Promoters and guarantors remain liable.'] },
      { h: 'Liquidation', p: ['A secured creditor has fourteen days from the liquidation commencement date to say that it will realise its own security. If it says nothing, it is treated as having given the security up. Where several creditors share an asset, two-thirds by value must agree.', 'The resolution professional cannot become the liquidator, and the committee of creditors now supervises the liquidation. Government dues do not rank as secured merely because a statute creates a charge.'] },
      { h: 'Not yet in force', p: ['The creditor-initiated process outside court, the group insolvency provisions and the cross-border rules still await notification. Plans should not be built on them yet.'] },
    ],
    check: ['Default records held with the information utility', 'Whether an application predates 26 May 2026', 'The fourteen-day date in any liquidation where you hold security'],
    sources: [['Press Information Bureau note on the 2026 Act', 'https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=158704&ModuleId=3&reg=3&lang=1'], ['Taxmann, key changes and commencement', 'https://www.taxmann.com/post/blog/ibc-amendment-act-2026-key-changes']],
  },
  {
    slug: 'gst-tribunal-after-july-window', title: 'GST second appeals now that the July window has closed',
    dek: 'The one-time window for older orders ended on 31 July 2026. The ordinary three months now applies, and an argument remains for those who missed it.',
    date: '2026-12-19', practice: 'taxation', minutes: 3,
    body: [
      { h: 'How the dates worked', p: ['For several years there was no tribunal to hear a second appeal under GST. When the Appellate Tribunal opened, older cases were given a fixed last date of 30 June 2026. After difficulties on the portal, a notification of 30 June 2026 moved it to 31 July 2026 for orders communicated before 1 May 2026.', 'Orders communicated on or after 1 May 2026 follow the ordinary rule: three months from communication. Section 112(6) allows up to three further months on sufficient cause.'] },
      { h: 'If the date was missed', p: ['Whether the Tribunal can condone delay after 31 July 2026 in an older case is disputed. One view is that the date was a final concession. The other is that the notification fixed the starting period only and left section 112(6) untouched.', 'That argument is available, but it weakens with time. An application should explain the whole of the delay and be filed at the earliest opportunity.'] },
      { h: 'The deposit', p: ['The admitted amount is payable in full. A further ten per cent of the disputed tax is needed in addition to what was deposited at the first appeal, subject to the statutory cap. Orders that impose penalty alone now carry a deposit too, and tribunals have had to decide which older orders that rule reaches.'] },
    ],
    check: ['The date of communication, and not the date of the order', 'Proof of the first appeal deposit', 'Whether recovery has been stayed on payment of the second deposit'],
    sources: [['SCC Online, on the extension to 31 July 2026', 'https://www.scconline.com/blog/post/2026/06/30/government-extends-deadline-for-filing-gstat-appeals-to-31-july-2026-by-ministry-finance/'], ['EY India alert', 'https://www.ey.com/en_in/technical/alerts-hub/2026/07/govt-notifies-31-july-2026-as-the-date-upto-which-appeal-in-specified-cases']],
  },
  {
    slug: 'tender-misread-shanti-construction', title: 'When the authority misreads its own tender',
    dek: 'A sand quarry on the Mahanadi gave the Supreme Court occasion to say when restraint in tender cases must give way.',
    date: '2026-12-19', practice: 'tender-public-procurement', minutes: 4,
    body: [
      { h: 'The facts', p: ['In July 2022 a Tehsildar in Cuttack district invited bids for a five-year sand quarry lease. Bidders had to file an income tax return for the previous financial year. The highest bidder, at Rs 2,127.27 per cubic metre, filed its return for 2020–21, because the due date for 2021–22 had not yet passed. The committee rejected the bid and accepted one at Rs 1,250.', 'The High Court upheld the rejection but told the successful bidder to match the higher price. Both sides appealed.'] },
      { h: 'The decision', p: ['In Shanti Construction v State of Odisha, 2025 INSC 1295, the Supreme Court set the award aside and ordered a fresh tender. Where an authority misinterprets a condition in a way that reduces competition and costs the State revenue, the court has a duty to interfere.'] },
      { h: 'The limit', p: ['The case does not open every evaluation to review. In August 2026 the Court again refused to allow interference with a tender at an advanced stage, where the challenge came late and others had already acted on the process.', 'Read together, the two decisions give a workable rule. Show a plain misreading with a public cost, and show it early.'] },
    ],
    check: ['The exact wording of the condition relied on for rejection', 'The price difference, and who bears it', 'How many days have passed since the rejection was communicated'],
    sources: [['Supreme Court Observer Law Reports', 'https://www.scobserver.in/supreme-court-observer-law-reports-scolr/shanti-constructions-v-state-of-odisha-rejection-of-tender/'], ['LiveLaw, on the August 2026 decision', 'https://www.livelaw.in/supreme-court/judicial-interference-in-tender-process-at-advanced-stage-not-warranted-challenge-must-be-prompt-supreme-court-546422']],
  },
  {
    slug: 'arresting-a-ship-off-odisha', title: 'Arresting a ship under India’s new maritime statutes',
    dek: 'Five shipping laws were replaced in seven months. The power to arrest a vessel still rests on the Admiralty Act of 2017.',
    date: '2026-12-19', practice: 'arbitration-adr', minutes: 4,
    body: [
      { h: 'What has changed', p: ['The Bills of Lading Act and the Carriage of Goods by Sea Act, both of 2025, apply from 10 September 2025. The Coastal Shipping Act and the Merchant Shipping Act apply from 15 March 2026, and the Indian Ports Act from 1 April 2026.', 'The Admiralty (Jurisdiction and Settlement of Maritime Claims) Act, 2017 remains in place. It still refers to the older statutes, and we have not found a conforming amendment.'] },
      { h: 'Who can arrest, and where', p: ['Eight High Courts have admiralty jurisdiction, and the High Court of Orissa is one of them. It extends to the territorial waters of the State, so a vessel at Paradip or Dhamra may be arrested by order of the court at Cuttack.', 'The claim must be a maritime claim listed in the Act. Unpaid supplies, crew wages, cargo loss, charterparty disputes and port dues are common examples.'] },
      { h: 'What a claimant needs', p: ['Evidence of the claim and its amount, proof that the owner at the time of the claim still owns the vessel, and its position. The court may require an undertaking in damages, because a wrongful arrest can be costly.', 'An owner will usually offer security to obtain release. Speed matters on both sides: the ship will sail, or it will run up port charges.'] },
    ],
    check: ['The one-year limit for cargo claims', 'Whether the claim is a lien that survives a change of ownership', 'An arbitration clause in the charterparty, which may run alongside the arrest'],
    sources: [['Candour Legal, commencement of the 2025 statutes', 'https://candourlegal.com/admiralty-maritime-law-india/2025-maritime-laws/'], ['Carriage of Goods by Sea Act, 2025', 'https://www.fao.org/faolex/en/documents/LEX-FAOC238928/carriage-of-goods-by-sea-act-2025-act-no-19-of-2025-ind-2025']],
  },
  {
    slug: 'modifying-an-arbitral-award', title: 'How far a court can modify an arbitral award',
    dek: 'Gayatri Balasamy settled a long disagreement by finding a narrow middle path between enforcing an award and starting again.',
    date: '2026-12-19', practice: 'arbitration-adr', minutes: 3,
    body: [
      { h: 'The question', p: ['Section 34 of the Arbitration and Conciliation Act, 1996 speaks of setting an award aside. It does not mention changing it. For years, courts differed on whether they could correct an award or had to annul the whole.'] },
      { h: 'The answer', p: ['On 30 April 2025 a Constitution Bench held, by four to one, that the power to set aside includes a limited power to modify. A court may sever an invalid part from a valid one, correct computational, clerical or typographical errors, and in some circumstances alter post-award interest.', 'It may not rehear the merits. Where a defect is debatable, the proper course is to send the award back to the tribunal under section 34(4). Justice Viswanathan dissented, holding that the Act does not permit modification at all.'] },
      { h: 'In practice', p: ['A party that has won most of its case can now ask the court to save the sound part of an award, which was not assured before. The party opposing it should say clearly why the good and bad parts cannot be separated.'] },
    ],
    check: ['Three months, and thirty days at most beyond that, to apply', 'Whether the claims in the award are separable', 'Whether a remission request should be made in the alternative'],
    sources: [['Supreme Court Observer, case page', 'https://www.scobserver.in/cases/courts-power-to-modify-an-arbitral-award/']],
  },
  {
    slug: 'labour-codes-one-wage-definition', title: 'Four Labour Codes and one definition of wages',
    dek: 'The Codes have been law since 21 November 2025. The new meaning of “wages” is the part most employers will feel first.',
    date: '2026-12-19', practice: 'labour-employment', minutes: 3,
    body: [
      { h: 'Where things stand', p: ['The Code on Wages, the Industrial Relations Code, the Code on Social Security and the Occupational Safety, Health and Working Conditions Code came into force together on 21 November 2025. They replace twenty-nine central laws.', 'Central rules followed on 8 May 2026. They govern establishments for which the Central Government is the appropriate government, such as mines, major ports, railways and banks. Most private factories and shops answer to the State. Published accounts of Odisha’s own rules conflict, so their status should be confirmed from the Gazette.'] },
      { h: 'The wage definition', p: ['Basic pay, dearness allowance and retaining allowance count as wages. Listed items such as house rent allowance, conveyance and commission do not. If the excluded items exceed half of total remuneration, the excess is treated as wages.', 'The effect is on provident fund, gratuity and other payments calculated on wages. A pay structure with a small basic and many allowances will cost more than it did.'] },
      { h: 'Fixed-term staff', p: ['Fixed-term employees are entitled to the same benefits as permanent staff doing the same work, and to gratuity in proportion to service without waiting five years.'] },
    ],
    check: ['Excluded allowances as a share of total pay', 'Which government is the appropriate one for each establishment', 'Contracts with labour contractors, and who bears a shortfall'],
    sources: [['Access Financial, guide to the Central Rules', 'https://accessfinancial.com/india-labour-codes-central-rules-2026/']],
  },
];
export const insightBySlug = Object.fromEntries(insights.map((i) => [i.slug, i]));
export const fmtDate = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
