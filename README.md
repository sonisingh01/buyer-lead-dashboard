# BuyerFinder Dashboard

A B2B buyer-lead management dashboard designed to help Indian manufacturers and exporters find and manage potential international buyers, particularly in the USA, for products such as Home Decor, Singing Bowls, and Lamps.

**Live Demo:** [BuyerFinder Dashboard](http://project-buyer-lead-dashboard.vercel.app/)

**GitHub Repository:** [buyer-lead-dashboard](https://github.com/sonisingh01/buyer-lead-dashboard)

> **Important Note:** All companies and contacts displayed in this project are fictional sample data. Buyer discovery, AI classification, email validation, and email sending are simulated. Email validation checks syntax only. The project does not perform real web scraping, Gemini AI classification, external email verification, or Gmail sending. The application is structured to support future API integrations.

## Project Workflow

Buyer Discovery → Contact Extraction → Email Validation → AI Classification → Qualified B2B Leads → Email Outreach → Follow-up Tracking → Database Management

## Screenshots

### Overview
![Overview](screenshots/01-overview.png)

### Buyer Discovery
![Buyer Discovery](screenshots/02-buyer-discovery.png)

### Leads Management
![Leads Management](screenshots/03-leads.png)

### Email Validation
![Email Validation](screenshots/04-email-validation.png)

### AI Classification
![AI Classification](screenshots/05-ai-classification.png)

### Email Outreach
![Email Outreach](screenshots/06-email-outreach.png)

### Research Sources
![Research Sources](screenshots/07-research-sources.png)

### Database Management
![Database Management](screenshots/08-database.png)

## Features

- **Overview:** Displays total leads, qualified buyers, valid emails, emails sent, pending follow-ups, and charts.
- **Buyer Discovery:** Search for potential buyers using product, country, state, city, and buyer type. Search results are simulated.
- **Leads Management:** View, search, filter, add, edit, and delete leads. Export lead data as CSV.
- **Email Validation:** Checks email syntax and categorizes addresses as valid, invalid, or unverified.
- **AI Classification:** Simulates classification of leads into B2B, B2C, or Irrelevant categories, with explanations and manual override.
- **Email Outreach:** Provides email templates, recipient selection, message previews, simulated sending, and follow-up tracking.
- **Research Sources:** Explains automated and manual buyer research platforms, including LinkedIn, Google Maps, ImportYeti, ThomasNet, Yellow Pages, Yelp, Chamber of Commerce, Apollo, and Lusha.
- **Database Management:** Maintains saved leads, detects and removes duplicate records, and displays activity history.

## Technologies Used

- **React:** Builds the dashboard interface using reusable components.
- **JavaScript:** Handles application logic, search, filtering, validation, classification rules, and CSV export.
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
├── screenshots/
│   ├── 01-overview.png
│   ├── 02-buyer-discovery.png
│   ├── 03-leads.png
│   ├── 04-email-validation.png
│   ├── 05-ai-classification.png
│   ├── 06-email-outreach.png
│   ├── 07-research-sources.png
│   └── 08-database.png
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

*Note: The structure above represents the expected project organization. Make sure the filenames and screenshot paths match the actual files in the repository.*

## AI Assistance

Claude AI was used extensively during the development of this project to assist with code generation, debugging, UI design, and documentation.

The overall project idea, requirements, and prompts were developed by me. I guided the AI-assisted development process, reviewed the generated implementation, and worked on running and understanding the application.

This project demonstrates the use of AI tools as development assistance while focusing on the practical implementation of the project requirements.

## Future Improvements

The following integrations can be added in future versions:

- Integrate the Gemini API for actual AI-based lead classification.
- Use a search API or a Node.js and Express backend for real buyer discovery.
- Integrate an email verification service for checking email addresses.
- Connect the Gmail API for actual email sending.
- Replace browser localStorage with MongoDB for centralized data storage.

## Deployment

The application is deployed using Vercel.

1. Push the project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/).
3. Import the GitHub repository.
4. Select the Vite framework preset if it is not detected automatically.
5. Click **Deploy**.

Future changes pushed to the connected GitHub repository can be deployed automatically.

**Live Website:** [BuyerFinder Dashboard](http://project-buyer-lead-dashboard.vercel.app/)

## Author

**Soni Singh**

GitHub: [sonisingh01](https://github.com/sonisingh01)