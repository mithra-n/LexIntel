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
  date: string;
  category: string;
};

export const newsUpdates: NewsUpdate[] = [
  {
    id: "1",
    title: "Supreme Court Rules on Digital Privacy Case",
    summary: "In a landmark decision, the Supreme Court has expanded digital privacy rights for citizens, affecting how tech companies handle user data.",
    date: "2024-07-28",
    category: "Constitutional Law",
  },
  {
    id: "2",
    title: "New E-Filing System Launched for High Courts",
    summary: "The Ministry of Law and Justice has rolled out a new unified e-filing system aimed at streamlining the litigation process in all high courts.",
    date: "2024-07-27",
    category: "Legal Tech",
  },
  {
    id: "3",
    title: "Corporate Tax Laws Amended",
    summary: "The Parliament has passed a new bill to amend corporate tax laws, introducing new compliance requirements for multinational corporations.",
    date: "2024-07-25",
    category: "Tax Law",
  },
  {
    id: "4",
    title: "Intellectual Property Rights for AI-generated Art Debated",
    summary: "A high-profile case has brought the issue of copyright and ownership of AI-generated creative works to the forefront of legal debate.",
    date: "2024-07-22",
    category: "IP Law",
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
