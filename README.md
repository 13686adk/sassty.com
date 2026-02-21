# Sassty - Payment Gateway Landing Page

A pixel-perfect React application recreating the Sassty fintech landing page.

## Tech Stack
- **React 18** with Vite
- **CSS Modules** per component
- **Google Fonts** – Poppins
- No external UI libraries

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
sassty/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx               # Root layout (Navbar + Page + Footer)
    ├── styles/
    │   └── global.css        # CSS variables, resets, shared utilities
    ├── pages/
    │   └── Home.jsx          # Composes all sections
    ├── components/
    │   ├── Navbar.jsx        # Fixed top navigation
    │   ├── Navbar.css
    │   ├── Hero.jsx          # Hero with phone mockup
    │   ├── Hero.css
    │   ├── Features.jsx      # Pay without worry section
    │   ├── Features.css
    │   ├── ApiSection.jsx    # API integration banner
    │   ├── ApiSection.css
    │   ├── Services.jsx      # 6-card services grid
    │   ├── Services.css
    │   ├── PaymentMethods.jsx # Hub & spoke payment methods
    │   ├── PaymentMethods.css
    │   ├── HowItWorks.jsx    # 4-step process
    │   ├── HowItWorks.css
    │   ├── Testimonials.jsx  # Customer reviews
    │   ├── Testimonials.css
    │   ├── Stats.jsx         # Metrics bar
    │   ├── Stats.css
    │   ├── FAQ.jsx           # Accordion FAQ
    │   ├── FAQ.css
    │   ├── CTABanner.jsx     # Call to action
    │   ├── CTABanner.css
    │   ├── Footer.jsx        # 4-column footer
    │   └── Footer.css
    └── assets/               # Place images/icons here
```

## Design Tokens (CSS Variables)

| Variable | Value | Usage |
|---|---|---|
| `--green-dark` | `#0d3d2e` | Hero/footer backgrounds |
| `--green-accent` | `#2e9c6e` | Borders, accents |
| `--green-btn` | `#1db954` | CTA buttons |
| `--dark-text` | `#111827` | Headings |
| `--gray-text` | `#6b7280` | Body text |
