export type DocumentTemplate = {
  slug: string;
  name: string;
  description: string;
  fields: { id: string; label: string; type: string; placeholder: string }[];
  template: (data: Record<string, string>) => string;
};

export const documentTemplates: DocumentTemplate[] = [
  {
    slug: "rental-agreement",
    name: "Rental Agreement",
    description: "Create a standard residential rental agreement.",
    fields: [
      { id: "landlordName", label: "Landlord Name", type: "text", placeholder: "John Doe" },
      { id: "tenantName", label: "Tenant Name", type: "text", placeholder: "Jane Smith" },
      { id: "propertyAddress", label: "Property Address", type: "text", placeholder: "123 Main St, Anytown" },
      { id: "rentAmount", label: "Monthly Rent ($)", type: "number", placeholder: "1200" },
      { id: "leaseStartDate", label: "Lease Start Date", type: "date", placeholder: "" },
    ],
    template: (data) => `
      <h2 class="text-xl font-bold mb-4 text-center">Rental Agreement</h2>
      <p class="mb-4">This rental agreement is made on ${new Date().toLocaleDateString()} between <strong>${data.landlordName || "[Landlord Name]"}</strong> (Landlord) and <strong>${data.tenantName || "[Tenant Name]"}</strong> (Tenant).</p>
      <p>The property is located at: <strong>${data.propertyAddress || "[Property Address]"}</strong>.</p>
      <p>The monthly rent is <strong>$${data.rentAmount || "[Rent Amount]"}</strong>, and the lease starts on <strong>${data.leaseStartDate || "[Lease Start Date]"}</strong>.</p>
      <br />
      <p><i>Your custom legal document content will appear here based on the form.</i></p>
    `,
  },
  {
    slug: "affidavit",
    name: "General Affidavit",
    description: "A sworn statement of fact for use in court proceedings.",
    fields: [
      { id: "deponentName", label: "Deponent Name", type: "text", placeholder: "Alex Ray" },
      { id: "deponentAddress", label: "Deponent Address", type: "text", placeholder: "456 Oak Ave, Sometown" },
      { id: "statement", label: "Statement of Fact", type: "textarea", placeholder: "I, the undersigned, do solemnly swear that..." },
    ],
    template: (data) => `
      <h2 class="text-xl font-bold mb-4 text-center">Affidavit</h2>
      <p class="mb-4">I, <strong>${data.deponentName || "[Deponent Name]"}</strong>, residing at <strong>${data.deponentAddress || "[Deponent Address]"}</strong>, do solemnly affirm and declare as follows:</p>
      <p class="mb-4">1. That I am the deponent herein and am fully conversant with the facts of the case.</p>
      <p class="mb-4">2. That the statement I am making is true to the best of my knowledge and belief.</p>
      <p class="mb-4"><strong>STATEMENT:</strong></p>
      <p class="mb-4 p-4 border rounded bg-muted">${data.statement || "[Statement of Fact]"}</p>
      <div class="mt-8">
        <p>_________________________</p>
        <p>Signature of Deponent</p>
      </div>
    `,
  },
];

export type NewsUpdate = {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  category: string;
};

export const newsUpdates: NewsUpdate[] = [
  {
    id: "1",
    title: "Supreme Court Expands Scope of 'Right to Life' to Include Climate Change Impact",
    summary: "In a landmark judgment (Case No. WP(C) 123/2024), the Supreme Court of India has ruled that the right to life and personal liberty under Article 21 of the Constitution includes the 'right against the adverse effects of climate change.' This decision mandates government bodies to take more stringent measures against environmental degradation.",
    content: "The ruling, delivered on October 28, 2024, came in response to a PIL filed by an environmental action group. The Court observed that climate change poses an 'existential threat' to humanity and that the failure to act decisively would violate the fundamental rights of citizens. The bench directed the central government to form a high-powered committee to devise a national climate action plan with enforceable targets for carbon emission reduction and renewable energy adoption. Legal scholars have hailed the decision as a pivotal moment for environmental jurisprudence in India, placing the onus of climate action squarely on the state.",
    date: "2024-10-28",
    category: "Constitutional Law",
  },
  {
    id: "2",
    title: "New E-Commerce Consumer Protection Rules Notified, Focus on 'Dark Patterns'",
    summary: "The Ministry of Consumer Affairs has notified the new E-commerce (Consumer Protection) Rules, 2024, which come into effect from December 1, 2024. The rules specifically target 'dark patterns' and deceptive user interface designs aimed at misleading consumers.",
    content: "The new regulations define 'dark patterns' as practices that 'subvert or impair consumer autonomy, decision-making, or choice.' This includes forced actions, subscription traps, and creating a false sense of urgency. E-commerce platforms are now required to provide clear, upfront information about pricing, return policies, and seller details. The rules also mandate the appointment of a Grievance Redressal Officer. Non-compliance can lead to significant penalties under the Consumer Protection Act, 2019. Companies are advised to review their website and app interfaces to ensure they align with the new guidelines.",
    date: "2024-10-15",
    category: "Consumer Law",
  },
  {
    id: "3",
    title: "Securities Appellate Tribunal (SAT) Sets Precedent on Insider Trading Liability",
    summary: "In a recent order, the Securities Appellate Tribunal (SAT) has clarified the extent of liability for 'tippees' in insider trading cases, emphasizing the need for the regulator (SEBI) to prove that the person receiving the tip knew it was unpublished price-sensitive information (UPSI).",
    content: "The case involved an appeal against a SEBI order that had penalized individuals for trading on information received from a company insider. SAT, in its ruling dated November 5, 2024, held that merely being a recipient of information is not enough to establish guilt. The regulator must demonstrate that the 'tippee' was aware of the confidential and price-sensitive nature of the information. This judgment reinforces the 'mens rea' (guilty mind) aspect in insider trading cases and is expected to influence how SEBI pursues such enforcement actions in the future.",
    date: "2024-11-05",
    category: "Securities Law",
  },
  {
    id: "4",
    title: "High Court Upholds Validity of Digital Signatures on Property Agreements",
    summary: "The Bombay High Court has upheld the legal validity of electronically signed property sale and lease agreements, provided they meet the criteria laid out in the Information Technology Act, 2000. This ruling is a major boost for the prop-tech sector.",
    content: "In a judgment delivered on November 10, 2024, the court dismissed a petition challenging an agreement for sale that was executed using Aadhaar-based e-signatures. The court clarified that as long as the electronic signature method is reliable and compliant with Section 3A of the IT Act, such agreements are as legally binding as physically signed documents. The decision is expected to significantly reduce paperwork and transaction times in real estate, encouraging the adoption of digital documentation platforms across the industry.",
    date: "2024-11-10",
    category: "Property Law",
  },
];


export type Lawyer = {
    id: string;
    name: string;
    specialty: string;
    location: string;
    avatarId: string;
    rating: number;
    lat: number;
    lon: number;
}

export const lawyers: Lawyer[] = [
    { id: "1", name: "Anjali Sharma", specialty: "Family Law", location: "Mumbai, MH", avatarId: "lawyer-1", rating: 4.9, lat: 19.0760, lon: 72.8777 },
    { id: "2", name: "Rohan Gupta", specialty: "Corporate Law", location: "Delhi, DL", avatarId: "lawyer-2", rating: 4.8, lat: 28.7041, lon: 77.1025 },
    { id: "3", name: "Priya Singh", specialty: "Criminal Defense", location: "Bengaluru, KA", avatarId: "lawyer-3", rating: 4.9, lat: 12.9716, lon: 77.5946 },
    { id: "4", name: "Vikram Reddy", specialty: "Real Estate Law", location: "Hyderabad, TS", avatarId: "lawyer-4", rating: 4.7, lat: 17.3850, lon: 78.4867 },
    { id: "5", name: "Suresh Kumar", specialty: "Cyber Law", location: "Chennai, TN", avatarId: "lawyer-2", rating: 4.8, lat: 13.0827, lon: 80.2707 },
    { id: "6", name: "Kavitha Nair", specialty: "Intellectual Property", location: "Coimbatore, TN", avatarId: "lawyer-1", rating: 4.9, lat: 11.0168, lon: 76.9558 },
];
