# BuyerFinder Dashboard

A B2B buyer-lead dashboard for Indian exporters (Home Decor, Singing Bowls, Lamps) targeting US buyers.
**All companies are fictional sample data. Discovery, AI classification, email validation (syntax only) and email sending are SIMULATED.**

## Technologies
- **React**: builds the pages from small components. **Plain CSS**: all styling in `src/styles.css`.
- **JavaScript**: logic (filtering, CSV export, rules). **localStorage**: saves leads in the browser, so no database is needed.
- **Vite** (only new tool): a dev server and build tool that runs React. `npm run dev` starts it, `npm run build` makes the deployable `dist` folder.
- Node.js/npm is needed only to install and run Vite. Express and MongoDB are not used because nothing here needs a server yet.

## Run locally
1. Install Node.js (nodejs.org). 2. Open a terminal in this folder. 3. `npm install` 4. `npm run dev` 5. Open the shown address (http://localhost:5173).

## Folder structure
- `index.html`: the single page; React fills `<div id="root">`.
- `src/main.jsx`: starts React. `src/App.jsx`: sidebar, page switching, saving data.
- `src/data.js`: sample leads, research sources, email templates. `src/utils.js`: email check, fake AI, fake search, CSV.
- `src/components.jsx`: reusable pieces (StatCard, Badge, BarChart...). `src/pages/`: one file per dashboard page.

## How the workflow works
`App.jsx` holds `leads` and `activity` in state and passes them to the current page. Pages call `setLeads(...)` to change data; a `useEffect` saves it to localStorage.
1. **Discovery**: `simulateSearch()` builds fake companies; "Add to leads" adds one as Unclassified.
2. **Leads**: `.filter()` handles search and filters; the form adds/edits; Delete uses `confirm`; `downloadCsv()` exports the shown rows.
3. **Email validation**: `isValidEmailSyntax()` uses a regular expression and sets valid/invalid.
4. **AI classification**: `classifyLead()` checks company-name keywords and returns a type plus an explanation. Replace it with a Gemini API call later.
5. **Outreach**: only B2B leads with valid emails are listed. Placeholders like `{{name}}` are filled by `fillTemplate()`. "Send" only marks leads as sent and sets a follow-up date 5 days ahead.
6. **Database**: finds duplicates by email or company name, removes them, shows activity history, resets sample data.
7. **Overview**: counts leads with `.filter()` and draws bars with `BarChart` (CSS widths, no chart library).

## Deploy with GitHub and Vercel
1. Create a GitHub repository, then in this folder: `git init`, `git add .`, `git commit -m "Initial commit"`, `git branch -M main`, `git remote add origin <your-repo-url>`, `git push -u origin main`.
2. Go to vercel.com, sign in with GitHub, click **Add New > Project**, import the repository.
3. Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Click **Deploy**.
4. Every later `git push` redeploys automatically.
