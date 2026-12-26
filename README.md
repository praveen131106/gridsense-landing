# GridSense

Landing page for **GridSense**, a prototype idea for monitoring low-voltage (LT) electricity distribution lines in India. Clamp-on sensor nodes on poles measure current and voltage, and comparing neighbouring nodes narrows down where power is being lost.

> Prototype stage. Dashboard values are demo data, no utility uses this system, and the pilot form is not connected to a server.

## What is in this repository

- A one-page marketing site (`index.html`, `src/styles/main.css`)
- A scroll-driven 3D background and an interactive 3D feeder model built with Three.js (`src/three/`)
- A sample dashboard with feeder switching, and a validated contact form (`src/main.js`)
- The brief the page was generated from (`gridsense-master-prompt.md`)

The sensor hardware and analytics are not in this repository.

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production files in dist/
```

## Next steps

- Connect the pilot form to a form service or a small API
- Load the 3D code only when it is needed, to make the first load faster

## Author

Praveen Kumar Nayak, ECE, RGUKT Nuzvid
