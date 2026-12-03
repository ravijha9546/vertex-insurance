# Vertex Insurance Solution
Next.js App Router starter. Run npm install, then npm run dev. On Windows PowerShell use npm.cmd if needed. Deploy to Vercel with project root at this directory.

Six campaign pages and responsive click-to-call buttons are included. Confirm company spelling and ownership/routing of the example phone number before launch.

Copy .env.example to .env.local. Configure a real HTTPS lead webhook and optional bearer token. Without a receiver the API intentionally returns an error rather than pretending to save a lead. No database is included. Configure rate limiting, privacy policy, verified business details, appropriate campaign-specific disclosures and consent review before public launch. Do not collect sensitive health information in these forms.

TrustedForm is optional: use the exact official installation instructions for this new verified domain. The script URL setting supports a direct script URL only; if the official snippet requires additional initialization or field configuration, adapt LeadForm accordingly. The endpoint forwards xxTrustedFormCertUrl if present. Verify actual field name, certificate creation, and Auto-Retain eligibility/configuration in ActiveProspect. Do not assume True Life Solution's verified domain applies to this site. Test using authorized test submissions. No retention or live integration has been verified.
