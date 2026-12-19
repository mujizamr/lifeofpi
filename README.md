# ApplyFlow

**A free, open-source job application tracker.** Keep your job search organised, track every application, prepare for interviews, and see your progress in one clean dashboard.

![ApplyFlow](https://placehold.co/1200x630/6d5ce8/ffffff?text=ApplyFlow+-+Job+Application+Tracker)

> ApplyFlow v1.0.0 is a local-first application. Your records are stored in your browser using `localStorage`; no account, server, API key, or paid service is required.

## Features

- **Dashboard overview** — total applications, interviews, offers, response rate, and pipeline breakdown.
- **Application management** — add, edit, delete, and search job applications.
- **Status tracking** — Wishlist, Applied, Interview, Offer, and Rejected.
- **Interview planning** — add interview dates and see upcoming interviews.
- **Useful details** — company, role, location, employment type, salary, job URL, and notes.
- **CSV export** — download your applications for backup or use in a spreadsheet.
- **Light and dark themes** — your theme preference is remembered.
- **Responsive interface** — works on desktop, tablet, and mobile.
- **Local-first privacy** — data stays in the browser on the device where it was entered.

## Screenshots

Add screenshots or a short GIF of your running app here before sharing the repository. Suggested files: `docs/screenshots/dashboard.png` and `docs/screenshots/applications.png`.

## Tech stack

- [React](https://react.dev/) 18
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Lucide React](https://lucide.dev/) icons
- CSS (responsive layout and themes)

## Requirements

- Node.js 20.19+ or 22.12+ recommended (Vite 6 requirement)
- npm 10+
- Git (optional, for cloning and contributing)

Check your versions:

```bash
node --version
npm --version
```

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/applyflow.git
cd applyflow
```

Replace `YOUR-USERNAME` with your GitHub username. Alternatively, download and extract the repository ZIP, then open a terminal in the `applyflow` folder.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed in the terminal, usually:

```text
http://localhost:5173
```

Vite refreshes the page when you edit source files.

### 4. Create a production build

```bash
npm run build
```

The production-ready files are generated in `dist/`.

### 5. Preview the production build

```bash
npm run preview
```

## Data and privacy

ApplyFlow v1 stores application records and the selected theme in browser `localStorage`. This makes the app easy to try and keeps data on the current browser profile, but it also means:

- Data is not synchronised between devices or browsers.
- Clearing browser site data can remove saved applications.
- There is no user login or cloud backup in this version.
- CSV export is provided so users can make their own backups.

Do not enter highly sensitive personal information. A future cloud-enabled release should add authentication, database access controls, and a clear privacy policy before storing personal data remotely.

## Project structure

```text
applyflow/
├── public/
├── src/
│   ├── App.tsx          # Main application and UI logic
│   ├── main.tsx         # React entry point
│   └── styles.css       # Responsive styles and themes
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Roadmap

- [x] Responsive dashboard and navigation
- [x] Create, edit, delete, and filter applications
- [x] Application pipeline and summary statistics
- [x] Interview date tracking
- [x] CSV export
- [x] Light and dark themes
- [ ] CSV import
- [ ] Browser extension to save job listings
- [ ] Optional cloud sync and authentication
- [ ] Calendar integration and reminders
- [ ] Automated tests and end-to-end tests
- [ ] Internationalisation

## Contributing

Contributions, bug reports, and feature ideas are welcome!

1. Fork the repository.
2. Create a branch: `git checkout -b feature/your-feature`.
3. Make your changes and test with `npm run build`.
4. Commit: `git commit -m "Add: your feature"`.
5. Push your branch and open a Pull Request.

Please keep pull requests focused and include screenshots for visible UI changes. If you find a bug, open an issue with steps to reproduce it and your browser/Node.js versions.

## License

Distributed under the MIT License. See [`LICENSE`](./LICENSE) for details.

## Acknowledgements

Built with React, TypeScript, Vite, and Lucide. Thanks to everyone who contributes to open-source software.
