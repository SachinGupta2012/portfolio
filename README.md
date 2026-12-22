# Sachin Gupta · AI/ML Engineer | Software Engineer | Data Science

A single-page portfolio built with React, TypeScript, Vite, Tailwind CSS and Lucide. The neural field uses the Canvas 2D API to morph a particle mesh through a cube, two spherical shells and a rotating 4D tesseract. Project illustrations are inline SVG.

![Sachin's portfolio home page](docs/preview.jpg)

## Local setup

Use Node.js 24 and npm. From the repository root, run these commands.

```sh
npm ci
npm run dev
```

For a production preview, run the following commands and open the local URL printed by Vite.

```sh
npm run build
npm run preview
```

The build type-checks the site and emits a static bundle in `dist/`. Vite uses relative asset paths for hosting at the domain root or under a repository subpath. The static page needs no environment variables. Email submission uses Web3Forms. The site requests fonts from Google Fonts and falls back to local system fonts.

## Exploring the site

- Select a project card and click through its pipeline to see implementation details and evaluation notes.
- Open the terminal with **Ctrl+K** or **Cmd+K**. Type `help` for instructions, `skills` for the stack, or a section name to navigate. The terminal only runs predefined actions.
- Run `resume` in the terminal to print the profile or save it as a PDF.
- Contact links open the visitor’s email app, GitHub or LinkedIn. The copy button copies the public email address.
- The animation pauses offscreen and starts paused when reduced motion is enabled.

## Email delivery

The form submits directly to Web3Forms using the [public access key](https://docs.web3forms.com/getting-started/faq) in `public/contact.json`. The key determines which inbox receives submissions. Only use a public form key here. If the key is unavailable, visitors can open a prefilled draft in Gmail or their email app instead.

For local testing, leave [Restrict to Domain](https://docs.web3forms.com/getting-started/pro-features/restrict-to-domain) disabled. If you use this option in production, configure the deployed hostname after testing.

[Web3Forms](https://docs.web3forms.com/how-to-guides/js-frameworks/react-js/simple-react-contact-form) receives the name, reply email, subject and message. Review submission retention in the provider dashboard. The page clears the fields only after provider acceptance. If no acknowledgement arrives within 12 seconds, it keeps the draft and offers both compose actions. Check the destination inbox after sending a test to verify delivery.

## Maintaining content

- `src/data.ts` contains profile links, metrics, projects, skills and work highlights.
- `src/main.tsx` contains the page layout, intro, profile editor and experience timeline.
- `src/Projects.tsx` contains the project artwork and interactive case studies.
- `src/NeuralField.tsx` contains the hero canvas renderer and motion preferences.
- `src/Contact.tsx` contains the form and clipboard handling.
- `src/Tools.tsx` contains the terminal and printable résumé.
- `src/style.css`, `src/content.css` and `src/panels.css` define the theme, section styles and dialogs.

## Tests

Run `npm run build` followed by `npm test` with Google Chrome installed. Playwright starts a preview server on port 4173 or reuses an existing preview. The tests cover the case studies, terminal, printable résumé view, contact links, clipboard copying, form validation, simulated provider responses, mobile menu and layout at eight viewport widths. The automated tests do not send email.