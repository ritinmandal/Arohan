# Arohan Banquets & Hospitality

Website for Arohan's two venues in Andheri West, Aum (7,000 sq. ft.) and Aura (2,500 sq. ft.).

Built with React, Vite, Tailwind CSS v4, GSAP (ScrollTrigger + SplitText) and Lenis smooth scrolling.

## Run

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # production build in dist/

## Before going live

- **Contact details**: `src/config.js` holds placeholder phone, WhatsApp, email, Instagram and address.
- **Photography**: `public/images/` holds licensed Unsplash placeholders. Replace them with professional shoots of Aum and Aura (same file names), especially `hero.jpg`, `aum-hall.jpg` and `aura-table.jpg`.
- **Enquiry form**: there is no backend yet. Submitting hands the details off to WhatsApp or email. Connect it to a CRM or form service to track leads.
- **Logo**: `src/assets/logo-mark.png` was extracted from the supplied artwork by `scripts/extract-logo.mjs`. A vector (SVG) version from the designer would be sharper.
