# Car-Shop | Elecar

A responsive electric vehicle landing page inspired by the original Elecar design. This project focuses on code organization, maintainability, and development workflow while preserving the original visual identity.

The page is built with modular HTML, CSS, and JavaScript. The **Popular cars** section is implemented as a React component with a Swiper slider, and the rest of the page is still plain HTML. This is a gradual migration, one section at a time.

## Screenshots

### Desktop Preview

![Car-Shop Desktop Preview](./docs/Design/desktop-wireframe.png)

### Mobile Preview

![Car-Shop Mobile Preview](./docs/Design/mobile-wireframe.png)

## Design

**Original Figma Design:**
[View the Elecar Design on Figma](https://www.figma.com/design/MXqnlCWUwEngNeBlEXZy7p/Figma-Design-Responsive-car-website--Community-?t=ANHyHu8PXBvGjg6L-0)

## Features

- Responsive layouts for desktop, tablet, and mobile devices
- Interactive mobile navigation menu
- Hero section featuring an electric vehicle and key statistics
- About, Popular, Featured, and Special Offers sections
- Popular cars slider built with React and Swiper (touch, drag, and pagination)
- Data-driven car cards rendered from a single data file
- Brand showcase and footer
- Locally stored images and SVG icons
- Modular CSS architecture for improved maintainability
- Vite-powered development server and production builds

## Technologies

- **HTML5**: Semantic page structure
- **CSS3**: Flexbox, Grid, and responsive layouts
- **JavaScript (ES Modules)**: Navigation and page behavior
- **React**: Popular cars section (component-based, data-driven)
- **Swiper**: Cars slider, installed through npm
- **Vite**: Development server and production build tooling
- **Google Fonts**: Typography
- **Git & GitHub**: Version control and project hosting
- **GitHub Pages**: Project hosting

## Project Structure

```text
Car-shop/
├── docs/
│   ├── Design/
│   ├── architecture.md
│   └── react-migration-plan.md
├── public/
├── src/
│   ├── assets/
│   │   ├── img/
│   │   ├── svg/
│   │   └── index.js            # image and icon helpers
│   ├── components/
│   │   ├── CarCard.jsx
│   │   └── PopularCars.jsx     # Swiper slider
│   ├── data/
│   │   └── cars.js
│   ├── scripts/
│   │   ├── modules/
│   │   │   └── navigation.js
│   │   └── main.js             # CSS import and navigation
│   ├── styles/
│   │   ├── base/
│   │   │   ├── global.css
│   │   │   ├── reset.css
│   │   │   ├── typography.css
│   │   │   └── variables.css
│   │   ├── components/
│   │   │   ├── buttons.css
│   │   │   └── cards.css
│   │   ├── layout/
│   │   │   ├── footer.css
│   │   │   └── header.css
│   │   ├── sections/
│   │   │   ├── about.css
│   │   │   ├── featured.css
│   │   │   ├── hero.css
│   │   │   ├── offers.css
│   │   │   └── popular.css
│   │   ├── main.css
│   │   └── responsive.css
│   └── main.jsx                # mounts React into #popular-root
├── .gitignore
├── DEMO.md
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.mjs
```

> The `dist/` directory is generated during a production build and should not be committed to Git.

## How the React Section Works

`index.html` contains an empty `<div id="popular-root"></div>`. `src/main.jsx` loads the existing page scripts and styles, then mounts the `PopularCars` component into that element. Car data lives in `src/data/cars.js`, so adding a car means adding one object to that array.

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm, included with Node.js

### 1. Clone the Repository

```bash
git clone https://github.com/00mohammad/Car-shop.git
```

### 2. Navigate to the Project Directory

```bash
cd Car-shop
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Build for Production

```bash
npm run build
```

Vite generates the production-ready files in the `dist/` directory.

### 6. Preview the Production Build

```bash
npm run preview
```

Open the preview URL displayed in your terminal.

## Deployment

The project uses Vite and is intended for repository-based GitHub Pages deployment.

For a repository named `Car-shop`, the Vite configuration uses the following base path:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/Car-shop/",
  plugins: [react()],
});
```

Building the project locally does not automatically publish it. GitHub Pages must be configured to deploy the production build, usually through a GitHub Actions workflow that publishes the contents of `dist/`.

## Technical Documentation

- [Architecture Documentation](./docs/architecture.md)
- [React Migration Plan](./docs/react-migration-plan.md)
- [Demo and Usage Notes](./DEMO.md)

## Live Demo

[View the Live Demo on GitHub Pages](https://00mohammad.github.io/Car-shop/)

## Future Improvements

- Convert the remaining sections (Hero, About, Featured, Offers, Footer) to React components
- Move the mobile navigation into a React component
- Improve accessibility, keyboard navigation, and semantic HTML
- Review image loading and asset optimization
- Test responsive behavior across common viewport sizes

## Author

**Mohammad Honarmande**

- GitHub: [@00mohammad](https://github.com/00mohammad)

---

This project is developed for front-end practice, portfolio development, and continuous improvement of modern web development skills.