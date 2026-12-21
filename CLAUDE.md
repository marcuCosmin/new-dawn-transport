@AGENTS.md

# New Dawn Transport

Website for New Dawn Transport (newdawntransport.co.uk), taxi and minibus hire in
Portsmouth and the south coast. Next.js App Router, React, TypeScript, Tailwind CSS.
SEO and responsive design are the priorities. The site replicates the approved
mockup: don't add content or elements it doesn't have (e.g. no phone number).

## Structure

- `app/`: routes and Next.js file conventions (layout, page, not-found, icons,
  share image, sitemap, robots, API route handlers).
- `components/`: components used by 2+ files. A component with its own helpers gets
  a folder with scoped files: `QuoteForm/QuoteForm.tsx`, `QuoteForm.const.ts`,
  `QuoteForm.utils.ts`, `QuoteForm.models.ts`.
- `globals/globals.const.ts`: site-wide constants (URL, business name, section
  ids, nav links) and `brandColors`, the only place colour values live.
- `app/index.css`: Tailwind theme (colour tokens mapped to the `--brand-*`
  variables, fonts, fluid type sizes, breakpoints) and the custom utilities
  (`page-wrap`, `btn`, `btn-solid`, `dawn-gradient`, `form-control`).
- Colours: change values only in `brandColors`; the root layout writes them to
  `:root` as `--brand-*` variables. A new colour also needs its line in the
  `@theme inline` block of `index.css`.
- Form controls are custom (Headless UI `Listbox`/`Popover`, `@daypicker/react`
  calendar): no native select or date picker, no number-input arrows.

### Where code lives

- Used by 2+ files → `components/`, `globals/` or `utils/`.
- Used by one file → stays in that file.
- Before adding anything, look for an existing mechanism and extend it instead of
  building a parallel one.

## Coding rules

- A function with 2+ parameters takes one object parameter.
- A function's parameter type is a named type declared directly above the
  function, with one blank line between:

      type QuoteFormFieldProps = { ... }

      const QuoteFormField = ({ ... }: QuoteFormFieldProps) => ...

- No useless comments. Add one ONLY when the code can't explain itself.
- Prefer flat `if` blocks and early returns over nesting.
- Keep types as tight as possible: derive them from their source (option lists,
  form rules, response types) instead of widening to `string` or `unknown`. A change
  must never loosen existing typing.
- No casts on guessed shapes; verify against docs or existing working usage.
  Contracts we own (request/response types) are trusted on both sides.
- Plain `try/catch`, not `.catch(callback)`.
- No helper for a one-off.
- Value → config mapping: a keyed lookup object (`Record<Union, Config>`), not a
  function with branches.
- Validate client payloads on the server with the same rules the form uses, then
  trust them; don't re-derive values server-side.
- Shape errors where they happen so the client gets a meaningful message.
- Pull repeated indexed lookups (`arr[i]`) into a const; destructure callback params.
- Export only what another file imports.
- Imports go from most external to most internal, one blank line between groups:
  1. third-party packages (`react`, `next/*`)
  2. the project's shared code (`@/components`, `@/globals`, `@/utils`, …)
  3. adjacent files (`./`, `../`)
- Structured data (JSON-LD) is typed with `schema-dts` and only describes content
  visible on the page.

## Workflow

- Explain the problem and the proposed change before coding; wait for approval.
- One verified batch at a time.
- Never commit or push; suggest a commit message instead.
- Before reporting done:
  - `npx next typegen` then `npx tsc --noEmit`
  - `npx eslint <files>`
  - `npx prettier --check --end-of-line auto <files>` (files are CRLF)
  - `npm run build`
