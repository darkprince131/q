import { SERVICES } from "./content";
import type { Consent, Field, FormId } from "./validate";

/* Every form on the site. Pages render these fields and /api/enquiry checks against them. */
export const FORMS: Record<FormId, { subject: string; fields: Field[]; consents: Consent[] }> = {
  contact: {
    subject: "Website enquiry",
    fields: [
      { name: "name", label: "Name", auto: "name" },
      { name: "email", label: "Email", type: "email", auto: "email", half: true },
      { name: "phone", label: "Phone", type: "tel", auto: "tel", half: true },
      { name: "service", label: "Select a Service", options: SERVICES.map((s) => s.nav), optional: true },
      { name: "description", label: "Description", area: true, optional: true },
    ],
    consents: [
      { text: "I agree to receive reports, articles, event invitations and other updates from Qudragen Consultancy via Email and WhatsApp.", optional: true },
      { text: "I have read and accept the", link: { label: "terms and conditions", href: "/terms-and-conditions" } },
    ],
  },
  partner: {
    subject: "Partner program enquiry",
    fields: [
      { name: "firstName", label: "First Name", auto: "given-name", half: true },
      { name: "lastName", label: "Last Name", auto: "family-name", half: true },
      { name: "workEmail", label: "Work Email", type: "email", auto: "email" },
      { name: "company", label: "Company", auto: "organization", half: true },
      { name: "phone", label: "Phone", type: "tel", auto: "tel", half: true },
      { name: "message", label: "Message", area: true, optional: true },
    ],
    consents: [],
  },
};
