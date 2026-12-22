# Website for [New Dawn Transport](https://newdawntransport.co.uk/)

Taxi and minibus hire in Portsmouth and the south coast.

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Setup

- **Install dependencies:**\
  &nbsp;npm i

- **Create the env files** (local only, never committed):\
  &nbsp;.env.development (used by npm run dev)\
  &nbsp;.env.production (used by the production build)

- **Set these variables in both, and on the production server:**\
  &nbsp;RESEND_API_KEY (the Resend API key that sends the quote requests)\
  &nbsp;CONTACT_FORM_RECIPIENT (the email address that receives them)

- **Run project:**\
  &nbsp;npm run dev (development server)\
  &nbsp;npm run build, then npm run start (production build)
