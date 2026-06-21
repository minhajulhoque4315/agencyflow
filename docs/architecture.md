# AgencyFlow OS Frontend Architecture

## Application Areas

- `app/(public)`: dynamic agency website
- `app/admin`: agency admin command center
- `app/client`: authenticated client portal
- `components/ui`: reusable primitives
- `components/layout`: dashboard shells and navigation
- `data`: replaceable seed data that mirrors backend contracts
- `types`: shared TypeScript domain contracts
- `lib`: utilities and formatting helpers

## Product Rule

All business-facing content should eventually come from the backend CMS, settings, CRM, project, billing, and portal APIs. The current `data/agency.ts` file acts as a typed mock API boundary for early implementation.
