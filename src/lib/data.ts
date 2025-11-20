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
    title: "Supreme Court Upholds Environmental Protection Act Provisions",
    summary: "In a significant ruling, the Supreme Court has upheld key provisions of the Environmental Protection Act, reinforcing the powers of regulatory bodies to enforce pollution control measures. The decision is seen as a major victory for environmental advocates.",
    content: "The case, which consolidated several petitions from industrial groups, challenged the authority of the Central Pollution Control Board (CPCB) to issue direct closure orders to non-compliant factories. The Court's bench, led by the Chief Justice, affirmed that such powers are essential for the 'preservation of a clean and healthy environment for future generations.' The ruling clarifies the procedural requirements for such orders, mandating a 'post-decisional hearing' but rejecting the argument for a mandatory 'pre-decisional hearing' which, the court noted, could 'frustrate the very purpose of the Act.'",
    date: "2024-08-15",
    category: "Environmental Law",
  },
  {
    id: "2",
    title: "Parliament Passes New Digital Personal Data Protection Act, 2024",
    summary: "The Indian Parliament has officially passed the new Digital Personal Data Protection Act (DPDP Act), 2024, introducing a comprehensive legal framework for data privacy in the country. Businesses are now scrambling to ensure compliance.",
    content: "The DPDP Act, 2024 introduces several new concepts, including the roles of 'Data Fiduciary' and 'Data Principal', and establishes a Data Protection Board of India for enforcement and adjudication. Key requirements for organizations include obtaining explicit consent for data processing, implementing 'reasonable security safeguards,' and reporting data breaches within a stipulated timeframe. Penalties for non-compliance are substantial, reaching up to ₹250 crore. Legal experts advise all businesses handling personal data of Indian citizens to conduct immediate compliance audits.",
    date: "2024-08-12",
    category: "Data Privacy",
  },
  {
    id: "3",
    title: "High Court Clarifies 'Work for Hire' Doctrine in AI-Generated Content",
    summary: "The Delhi High Court has issued a clarifying judgment on the 'work for hire' doctrine in the context of content created using generative artificial intelligence, setting a precedent for copyright ownership in the creative tech industry.",
    content: "In the case of 'Creative Labs Pvt. Ltd. vs. AI Art Inc.', the court ruled that AI-generated work can be considered 'work made for hire' only if a clear contractual agreement exists that explicitly assigns copyright to the user or commissioning party. In the absence of such a contract, the Court suggested that the copyright might not subsist at all, or could be attributed to the developer of the AI model, depending on the specifics of the AI's operation and terms of service. This ruling underscores the critical importance of well-drafted contracts in the AI and media sectors.",
    date: "2024-08-10",
    category: "IP Law",
  },
  {
    id: "4",
    title: "Insolvency and Bankruptcy Code (Amendment) Bill Introduced",
    summary: "A new amendment to the Insolvency and Bankruptcy Code (IBC) has been introduced, aiming to streamline the resolution process for startups and MSMEs with a pre-packaged insolvency resolution framework.",
    content: "The proposed amendment seeks to reduce the time and costs associated with the corporate insolvency resolution process (CIRP) for smaller enterprises. The 'pre-pack' model allows for a resolution plan to be negotiated between the debtor and its creditors prior to the formal initiation of insolvency proceedings. This is expected to provide a faster, more efficient, and less disruptive path to resolving financial distress for small businesses, which are critical to the Indian economy.",
    date: "2024-08-05",
    category: "Corporate Law",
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
