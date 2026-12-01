## Full-width layout update

The site shell, navigation, main pages, and footer now span the browser width. The gray presentation frame and top presentation labels have been removed. Hero typography, portrait, and stickers scale with the viewport.

Home includes all three original supplied photos (outdoor headshot, striped-shirt portrait, and event photo). About includes the city illustration, striped-shirt illustration, and original character sticker. The Bauhaus cutout remains in the hero and About profile. Large original photos are served as optimized WebP files, with galleries loaded lazily.

# Current design: Bauhaus developer portfolio

The October redesign follows the supplied reference: oversized condensed developer heading, two introductory text columns, an asymmetric rounded grid panel, black-and-white portrait, and functional colored skill stickers. Separate Home, About, Projects, Skills, Experience, and Contact pages are retained.

## Colors and themes

Shared solid accents: teal `#76cec5`, yellow `#ffdb22`, orange `#f58a16`, pink `#ec628c`, lime `#b6e475`. Dark mode uses near-black and warm white; light mode reverses the main surfaces and text. Theme choice is saved under `aarya-theme` in localStorage with safe fallback when storage is unavailable. An early HTML script restores the saved theme before React loads.

The previous GTA hero and walking section are no longer mounted, so Three.js is not included in the portfolio's production JavaScript. Their source files remain available.

## Portrait asset

- Tool: built-in imagegen, using the user's striped-shirt photo as the reference.
- Final PNG: `src/assets/aarya-bauhaus-cutout.png`.
- Optimized asset used on Home and About: `src/assets/aarya-bauhaus-cutout.webp`.
- Initial prompt: Edit the supplied portrait into natural high-contrast black-and-white photography; preserve identity, face, hand-on-hair pose, striped shirt and proportions; remove background to transparent alpha; retain entire hair and elbow; no text, borders, shadows, or extra objects.
- Correction prompt: Remove the entire gray-black background to actual transparent alpha; keep the photographed man and black-and-white appearance unchanged; no replacement fill or shadow.

## Checks

Production build, ESLint, and existing tests pass. The cutout alpha was checked and the image visually inspected. No connected browser is available, so exact reference matching and live theme/interaction rendering remain unverified.

---

# Previous design notes

# Portfolio redesign

GTA-inspired illustrated visuals, preserving the original near-black, orange, pink, and purple palette. Plain professional wording, solid readable headings, and larger body text. Home, About, Projects, Skills, Experience, and Contact render as separate pages at `#/home`, `#/about`, `#/projects`, `#/skills`, `#/experience`, and `#/contact`. Hash routing supports direct links, refresh, and browser history on static hosting without server rewrite rules.

## Artwork

- Tool: built-in imagegen.
- Original generated asset: `src/assets/aarya-city.png`.
- Web-optimized asset used by the site: `src/assets/aarya-city.webp`.
- Reference: user-supplied portrait photography and existing illustrated portrait.
- Prompt: Use case: stylized-concept. Create a premium GTA loading-screen style illustration for a developer portfolio hero. Use the attached reference portrait for the same young Indian man's recognizable face, dark wavy hair, mustache and short beard. Subject waist up wearing an open white collared shirt with dark shoulder bag strap, confident relaxed expression. Bold black ink outlines, hand-painted cel shaded comic illustration, sophisticated detailed face. Landscape composition 1536x1024, subject occupies right 55%, head fully visible with room above, left 40% dark atmospheric negative space. Backdrop: cinematic coastal city at dusk with palm silhouettes and distant buildings, glowing enormous burnt-orange sun, purple magenta haze. Strict palette warm orange, muted pink, deep plum, near black, cream. Dark edges blend into #0a090b. No text, no typography, no logos, no guns. Premium original video-game key art.

## Interaction

Project filters, page navigation, mobile menu with Escape support, email copy with mail fallback, résumé PDF, and external project links. Each page has its own main heading and document title. Navigation resets scroll and focuses the main content. Scroll reveals, parallax, marquee, and hover animation respect reduced-motion preferences and the footer motion toggle. No simulated activity statistics or forced intro delay.

## Updated portrait and skills

- New portrait: `src/assets/aarya-portrait.png`; optimized site asset: `src/assets/aarya-portrait.webp`.
- Created with built-in imagegen from the supplied striped-shirt photo; displayed on About.
- Prompt: Use case: style-transfer. Transform the supplied portrait photo into a polished GTA loading-screen inspired hand-painted illustration. Preserve this exact man's recognizable facial features, dark hair, beard, head tilt, hand resting on hair, raised elbow, and cream short-sleeved shirt with pink vertical stripes. Portrait composition, show entire hair and elbow and torso as in reference. Confident natural expression. Bold clean dark ink contours, sophisticated cel-shaded skin and fabric, detailed face, warm orange rim lighting. Replace pastel photo background with deep plum and muted pink sunset gradient with subtle orange light, minimal palm silhouettes. Palette near-black, warm orange, pink, purple and cream. No words, text, logos or weapons. Premium illustrated portrait for professional developer About page.
- Technology icons: local SVGs in `public/tech`, sourced from Devicon v2.17.0; license included alongside them.
- Experience and skill development use connected, dated timelines. Skill timeline dates describe existing roles, not invented dates for learning individual technologies. Roles overlap.

## Verification

Build and ESLint pass. Server-rendered smoke checks cover all six pages, missing-page fallback, one main heading per page, isolated page content, navigation destinations, seven projects, five experience entries, and the full six skill groups. Browser visual and interactive checks remain unavailable because no browser is connected in this session.

## Local preview

Run `npm run dev` and open the local address printed by Vite. Run `npm run build` and `npm run lint` for validation.

## Full skills, timeline, and 3D update

- Restored all 49 skill entries across the six original categories, using local technology logos and readable text labels.
- Experience uses alternating cards on desktop and a connected single-column layout on mobile. Hover, keyboard focus, or the Skills used button reveals each role's original stack and learning tags.
- Hero artwork starts below the header and is top-aligned without zoom, preserving the hair silhouette.
- Home includes a Three.js scene with a custom procedural 3D character inspired by the supplied portrait: dark wavy hair, beard, cream/pink striped shirt, articulated limbs, and a scroll-controlled walk cycle. This is a stylized likeness, not a photo-derived 3D scan.
- Three.js loads in a separate chunk. Rendering is demand-driven and stops offscreen or in hidden tabs. Canvas resolution is capped, resources are disposed on navigation, and unavailable WebGL falls back to the illustrated portrait. Reduced motion produces a static scene.
- `npm test` checks full skill coverage and local icon availability, role stack data, opposite limb motion, reduced-motion poses, and character bounds across the scroll range.
- Browser rendering remains unverified because no browser is connected.
