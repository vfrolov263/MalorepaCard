# Personal Game Developer Portfolio

## 1. Project Overview

Build a polished, responsive, bilingual personal portfolio website for a Game Developer, Gameplay Developer, and Software Engineer.

The website presents:
- Three major game projects intended for Steam.
- One interactive web music video project.
- A collection of smaller Game Jam projects.
- Personal information, technical skills, and contact links.

Languages: English (`en`) and Russian (`ru`).

Visual direction: **Cinematic Editorial** — a combination of Dark Cinematic and Minimal Editorial.

The website should feel like a carefully art-directed creative developer portfolio, not a generic developer template or a game UI.

## 2. Core Principles

- Prioritize visual quality, clarity, performance, and maintainability.
- Keep the implementation simple. Do not introduce unnecessary abstractions.
- Prefer readable, straightforward code over clever solutions.
- Make changes incrementally.
- Reuse existing components and patterns.
- Do not rewrite working code without a clear reason.
- Do not invent project details, achievements, links, technologies, or personal information.
- If essential information is missing, use clearly marked placeholders or ask the user.
- Preserve the existing design direction unless explicitly asked to change it.

## 3. Technology Stack

Use the following stack:

- Vite
- React
- TypeScript
- CSS Modules
- CSS custom properties for design tokens
- GitHub Pages for deployment

Additional libraries may be introduced only when they provide clear value.

Before adding a dependency:
1. Check whether the functionality can be implemented with existing tools.
2. Explain why the dependency is useful.
3. Avoid adding large libraries for minor features.

Do not introduce a backend, database, CMS, global state manager, or React Router unless the project requirements genuinely change.

Do not introduce Phaser. This project is a portfolio website, not a game.

## 4. Architecture

- Use functional React components and TypeScript.
- Keep components focused on one responsibility.
- Separate content/data from presentation.
- Keep reusable UI components in `src/components/`.
- Keep page sections in `src/sections/`.
- Keep translations in `src/content/translations/`.
- Keep project information in dedicated content files.
- Keep global design tokens in CSS variables.
- Use CSS Modules for component-specific styles.
- Avoid unnecessary prop drilling and premature abstractions.

Do not create a component or utility for a single trivial use case unless it improves clarity.

## 5. Design System

Follow the Cinematic Editorial direction.

### Visual language

- Dark graphite background, not pure black.
- Warm off-white primary text.
- Restrained secondary text.
- One carefully selected accent color.
- Strong typography and editorial composition.
- Generous spacing and consistent alignment.
- Large, high-quality project imagery.
- Subtle borders and restrained surface variations.

### Avoid

- Excessive neon.
- Unnecessary gradients and glow effects.
- Decorative HUD elements.
- Generic dashboard layouts.
- Excessive glassmorphism.
- Random animations and visual effects.
- Too many competing accent colors.
- Overly rounded cards everywhere.

### Layout

- Use a consistent spacing scale.
- Use a consistent content width.
- Maintain a clear typographic hierarchy.
- Use CSS Grid and Flexbox appropriately.
- Design mobile layouts intentionally, not as an afterthought.

Do not introduce arbitrary values when an existing design token can be reused.

## 6. Content and Localization

The website must support English and Russian.

- English route: `/en/`
- Russian route: `/ru/`
- Provide a visible language switcher.
- Switching languages should preserve the current section where practical.
- All interface text must be translated.
- Never hardcode user-facing text directly into shared components.
- Keep translations organized and typed.
- Avoid duplicating entire components for different languages.
- Preserve official project names, product names, and technical terminology.
- Do not machine-translate project descriptions without reviewing the result.

Project data and translations should remain separate where practical.

Ensure page titles, descriptions, and language metadata are appropriate for each language.

## 7. Project Presentation

### Selected Work

The three major Steam projects receive the most visual attention.

Each project may include:
- Title.
- Short description.
- Genre.
- Development role.
- Technologies and tools.
- Screenshots or artwork.
- Steam or project link.

Do not invent missing information.

### Interactive Work

Present the interactive music video as a separate featured case.

Emphasize its interactive nature and web technology where confirmed by the user.

### Game Jams

Present Game Jam projects as a compact collection.

Do not give every small project a large standalone case study unless explicitly requested.

## 8. Assets and Media

- Use optimized images in modern formats where practical.
- Avoid unnecessarily large images.
- Preserve image aspect ratios unless intentional cropping is part of the design.
- Use descriptive filenames.
- Provide meaningful alt text for informative images.
- Use lazy loading for non-critical images.
- Do not autoplay audio.
- Respect reduced-motion preferences.
- Do not use copyrighted assets from external sources without permission.
- Do not fabricate screenshots or project artwork.

Use placeholders only when clearly identified as placeholders.

## 9. Responsive Design and Accessibility

The website must work on:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

Requirements:
- No horizontal overflow.
- Readable typography at all viewport sizes.
- Accessible contrast.
- Semantic HTML.
- Keyboard-accessible navigation.
- Visible focus states.
- Appropriate alt text.
- Respect `prefers-reduced-motion`.

Do not sacrifice usability for decorative effects.

## 10. Animation

- Prefer CSS transitions and animations for simple effects.
- Keep animations subtle and purposeful.
- Avoid unnecessary animation libraries.
- Avoid excessive scroll-triggered effects.
- Do not make content inaccessible when JavaScript or animation is unavailable.
- Respect reduced-motion settings.

Motion should support the visual experience, not distract from the projects.

## 11. Performance and SEO

- Keep the website lightweight.
- Avoid unnecessary dependencies.
- Optimize images and fonts.
- Minimize layout shifts.
- Lazy-load below-the-fold media.
- Use semantic document structure.
- Provide page titles and meta descriptions.
- Configure language metadata and `hreflang` links.
- Ensure GitHub Pages deployment works with the configured Vite base path.

Do not add complicated SEO tooling for a small static portfolio.

## 12. GitHub Pages

GitHub Pages is the deployment target.

- Keep Vite's `base` configuration compatible with the repository URL.
- Do not assume the website is hosted at the domain root.
- Verify asset paths in production builds.
- Keep deployment configuration simple.
- Do not introduce server-side routing requirements.
- Test the production build before considering a task complete.

## 13. Development Workflow

Work in small, verifiable steps.

For every task:

1. Inspect the relevant existing files before editing.
2. Understand the current implementation.
3. Identify the smallest reasonable change.
4. Implement the change.
5. Check TypeScript and build errors.
6. Verify that existing functionality still works.
7. Summarize what changed and mention any remaining issues.

Do not make unrelated changes while implementing a task.

If a task affects architecture or multiple sections, propose a short implementation plan first.

If requirements are ambiguous and the decision has a significant visual or architectural impact, ask the user before proceeding.

For minor implementation details, make a reasonable choice and continue.

## 14. Code Quality

- Use strict TypeScript where practical.
- Avoid `any` unless absolutely necessary.
- Prefer explicit and understandable types.
- Avoid duplicated logic.
- Remove unused imports and dead code.
- Use meaningful component and variable names.
- Keep styling consistent with the existing design system.
- Do not suppress TypeScript or lint errors just to make a build pass.
- Do not leave debugging code in production.

Do not add tests or testing frameworks solely for appearance. Add meaningful checks where they provide value.

## 15. Git and Safety

- Never overwrite user content without a clear reason.
- Do not delete assets or files unless they are confirmed to be unused.
- Do not modify secrets, credentials, or unrelated configuration.
- Do not commit or push changes unless explicitly requested.
- Do not run destructive commands without explaining their impact and receiving approval.
- Keep changes focused and reviewable.

## 16. Communication

At the end of each task, provide a concise summary:

- What was implemented.
- Which important files were changed.
- What checks were performed.
- What remains incomplete, if anything.

Do not claim that something was tested if it was not.

Prefer practical explanations over long theoretical discussions.

The user makes final decisions about design, content, architecture, and scope.