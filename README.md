# CareerHub

A job finder website: search and filter open jobs, read full job pages with the pay shown, save jobs, apply through a short form and follow each application on a dashboard.

React 19, React Router 8, Tailwind CSS 4, Lucide icons and Vite 8. There is no backend. Accounts, saved jobs and applications are kept in the browser with `localStorage`.

## Look at it

Double-click `CareerHub.html`. It is the finished site in one file and needs nothing installed.

## Work on it

You need [Node.js](https://nodejs.org) 22.22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site with live reload |
| `npm run build` | Builds the site for hosting into `dist/` |
| `npm run preview` | Serves the finished build to check it |
| `npm run build:single` | Packs the whole site into one file, `dist-single/index.html`. `CareerHub.html` is a copy of it |
| `npm run lint` | Checks the code |

To see the account pages with content in them, open **Login** and press **Use the demo account**.

When you host `dist/`, send every unknown address to `index.html` so that links such as `/jobs/ux-researcher-lumenary` open directly. Most static hosts call this a rewrite or single-page app setting. The one-file build does not need it.

## Pages

| Address | Page |
| --- | --- |
| `/` | Homepage |
| `/jobs`, `/jobs/:jobId` | Search with filters, job details |
| `/companies`, `/companies/:slug` | Companies, company profile |
| `/advice`, `/advice/:slug` | Career advice, article |
| `/about` | About, questions, contact form |
| `/login`, `/register` | Login, registration |
| `/dashboard`, `/applications`, `/saved`, `/profile` | Account pages (`/saved` also works without an account) |
| `/privacy`, `/terms` | Privacy notes, terms |

## Folders

```
src/
  components/
    about, account, advice, auth, companies, home, jobs   Parts of one area
    brand          CareerHub logo and the company logos
    illustration   The building and the scenes in its windows
    layout         Header, menus, footer
    ui             Buttons, fields, dialogs, tabs and other shared parts
  context/         Login, saved jobs and applications, toasts, the apply form
  data/            Sample jobs, companies, articles and questions
  hooks/           Search state in the address bar, stored state, small helpers
  lib/             Search, pay, dates, validation, storage
  pages/           One file per page
  router/          Routes
  styles/          Design tokens and base styles
```

## Change things

**Colors, type and shadows** are tokens at the top of `src/styles/index.css`. Change `--color-navy-*` and `--color-electric-*` to change the look of the whole site.

**Jobs** are in `src/data/jobs/`, one file per category. Add an object to the list and it appears in search, filters, counts and the homepage figures. `company` is the `slug` of a company in `src/data/companies.js`. `daysAgo` sets the posting date, so the samples always look recent.

**Companies** are in `src/data/companies.js`. Each logo is a small drawing in `src/components/brand/companyMarks.jsx` under the same `slug`.

**Search** is in `src/lib/search.js`. Related words ("developer" also finds engineers) are in `src/lib/words.js`.

## Data in the browser

Every key starts with `careerhub:`.

| Key | Content |
| --- | --- |
| `session`, `accounts` | Who is logged in, and the accounts made in this browser |
| `activity:guest`, `activity:<email>` | Saved jobs, applications, followed companies, saved searches, recently viewed |
| `checklist:<article>` | Ticked items in an article |
| `draft:<form>` | Half-finished forms, never passwords |
| `messages` | Messages written in the contact form |
| `last-email` | The email offered on the login page, if "Remember my email" is ticked |

What a visitor does before logging in moves into the account when they log in or sign up.

## Connect a backend

Replace what happens inside these files and the pages stay as they are:

- `src/context/AuthContext.jsx`: register, log in, reset password, update profile. Check passwords on the server. Here they are only hashed in the browser, which is enough for a demo and not for real users.
- `src/context/ActivityContext.jsx`: save a job, send or withdraw an application, follow a company, save a search
- `src/components/about/ContactForm.jsx`: send the message
- `src/data/`: load jobs and companies from your API

The companies, people, jobs and figures are invented for this demo. The logos are original drawings.
