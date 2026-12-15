# BuyerFinder Dashboard

A B2B buyer-lead management dashboard designed to help Indian manufacturers and exporters find and manage potential international buyers, particularly in the USA, for products such as Home Decor, Singing Bowls, and Lamps.

**Live Demo:** [BuyerFinder Dashboard](http://project-buyer-lead-dashboard.vercel.app/)

**GitHub Repository:** [buyer-lead-dashboard](https://github.com/sonisingh01/buyer-lead-dashboard)

> **Note:** All companies and contacts displayed in this project are fictional sample data. Buyer discovery, AI classification, email validation, and email sending are simulated. Email validation checks syntax only. The project does not perform real web scraping, Gemini AI classification, external email verification, or Gmail sending. The application is structured to support future API integrations.

## Project Workflow

Buyer Discovery → Contact Extraction → Email Validation → AI Classification → Qualified B2B Leads → Email Outreach → Follow-up Tracking → Database Management

## Features

- **Overview:** Displays total leads, qualified buyers, valid emails, emails sent, pending follow-ups, and charts.
- **Buyer Discovery:** Search for potential buyers using product, country, state, city, and buyer type.
- **Leads Management:** View, search, filter, add, edit, and delete leads. Export lead data as CSV.
- **Email Validation:** Checks email syntax and categorizes addresses as valid, invalid, or unverified.
- **AI Classification:** Simulates classification of leads into B2B, B2C, or Irrelevant categories, with explanations and manual override.
- **Email Outreach:** Provides email templates, recipient selection, message previews, simulated sending, and follow-up tracking.
- **Research Sources:** Explains platforms used for buyer research, including LinkedIn, Google Maps, ImportYeti, ThomasNet, Apollo, and Lusha.
- **Database Management:** Maintains saved leads, detects duplicate records, and displays activity history.

## Technologies Used

- **React:** Builds the dashboard interface using reusable components.
- **JavaScript:** Handles application logic, search, filtering, validation, and CSV export.
- **HTML:** Provides the structure of the application.
- **Plain CSS:** Handles styling and responsive layouts.
- **localStorage:** Stores application data in the browser without requiring a backend.
- **Vite:** Provides the development server and production build tools.

## Installation and Setup

### Prerequisites

Install [Node.js](https://nodejs.org/) before running the project.

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/sonisingh01/buyer-lead-dashboard.git
   ```

2. Navigate to the project directory:

   ```bash
   cd buyer-lead-dashboard
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173
   ```

## Project Structure

```text
buyer-lead-dashboard/
│
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── utils.js
│   ├── components.jsx
│   ├── styles.css
│   └── pages/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: This is the expected project structure. The actual files and folders in the repository may differ.*

## AI Assistance

Claude AI was used extensively during the development of this project to assist with code generation, debugging, and documentation.

Overall idea and prompting was mine. 

This project demonstrates an AI-assisted development workflow.

## Future Improvements

The following integrations can be added in future versions:

- Integrate Gemini API for actual AI-based lead classification.
- Use a search API or a Node.js and Express backend for real buyer discovery.
- Integrate an email verification service for checking email addresses.
- Connect the Gmail API for actual email sending.
- Replace browser localStorage with MongoDB for centralized data storage.

## Deployment

The application is deployed using Vercel.

1. Push the project to GitHub.
2. Import the GitHub repository into Vercel.
3. Select the Vite framework preset if it is not detected automatically.
4. Click **Deploy**.

Future changes pushed to the connected GitHub repository can be deployed automatically.

**Live Website:** http://project-buyer-lead-dashboard.vercel.app/

## Author

**Soni Singh**

GitHub: [sonisingh01](https://github.com/sonisingh01)