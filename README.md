# Riverside Community College — Teaching Repository

A classroom-ready React application used to demonstrate the GitHub software-development workflow to first-year students.

---

## 1. Project Overview

This repository contains a small college information website built with React, TypeScript, and Vite. It is intentionally simple so that first-year students can read and understand every file.

The site is used during a live lesson on version control. Students receive a Jira ticket, implement a small feature, and move their work through a complete development workflow:

**Jira Story → Feature Branch → Code Change → Commit → Push → Pull Request → Code Review**

---

## 2. Scenario and Jira Ticket

**Ticket:** WEB-104  
**Title:** Add Contact an Advisor Button

**User story:**  
As a prospective student,  
I want to contact an academic advisor,  
so that I can ask questions about a program.

**Acceptance criteria:**

1. A "Contact an Advisor" button appears on the homepage.
2. The button displays exactly "Contact an Advisor."
3. Selecting the button opens the advisor contact page.
4. The feature works on desktop and mobile screen sizes.
5. The button follows the website's existing visual style.

> **Note:** The starter branch does **not** include this button. You will add it during the lesson.

---

## 3. Learning Objectives

By the end of this activity you will be able to:

- Create and switch to a feature branch.
- Make a focused code change to satisfy acceptance criteria.
- Write a descriptive commit message.
- Push a branch to GitHub.
- Open a pull request and complete the template.
- Review a classmate's pull request.

---

## 4. Application Setup

### Prerequisites

- [Node.js 20 LTS](https://nodejs.org/) or later
- A GitHub account
- Git installed locally

### Install dependencies

```bash
npm ci
```

---

## 5. GitHub Codespaces (Recommended)

The fastest way to start is directly in your browser using GitHub Codespaces.

1. Open this repository on GitHub.
2. Click **Code** → **Codespaces** → **Create codespace on main**.
3. Wait for the container to build and dependencies to install (about 60 seconds).
4. The Vite development server starts automatically on port 5173.
5. Click **Open in Browser** when the port-forwarding notification appears.

You do not need to install anything locally.

---

## 6. Local Development

```bash
# Install dependencies
npm ci

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 7. Repository Structure

```
src/
  components/
    Header.tsx          Shared navigation header
    Header.css
    Footer.tsx          Shared footer
    Footer.css
    ProgramCard.tsx     Reusable program card component
    ProgramCard.css
  pages/
    HomePage.tsx        ← You will edit this file
    HomePage.css
    ProgramsPage.tsx
    AboutPage.tsx
    AdvisorContactPage.tsx   Already exists — link to this page
    NotFoundPage.tsx
  styles/
    global.css          Design tokens and shared styles
  __tests__/
    assignment/
      contact-advisor.test.tsx   Assignment tests (WEB-104)
    components/
      Header.test.tsx
      ProgramCard.test.tsx
    pages/
      routing.test.tsx
  App.tsx               Route definitions
  main.tsx              Application entry point
  test-setup.ts
```

---

## 8. GitHub Workflow

```
main ──────────────────────────────────────────────────► main
        │                                        ▲
        │ git checkout -b feature/WEB-104...     │
        ▼                                        │
   feature branch ── commits ── push ── pull request ── review ── merge
```

---

## 9. Assignment Steps

### Step 1 — Create the feature branch

```bash
git checkout -b feature/WEB-104-contact-advisor
git branch   # confirm you are not on main
```

### Step 2 — Run the application

```bash
npm run dev
```

Open the app and confirm the homepage does **not** yet show a "Contact an Advisor" button.

### Step 3 — Implement the feature

Open `src/pages/HomePage.tsx` and look for the `TODO (WEB-104)` comment in the hero section.

Add a button or link that:
- Is labeled exactly **"Contact an Advisor"**
- Links to `/contact-advisor`
- Uses the existing `btn` CSS classes

**Example approach:**

```tsx
import { Link } from 'react-router-dom'

// Inside the hero section, after the Explore Programs button:
<Link to="/contact-advisor" className="btn btn--outline hero__cta">
  Contact an Advisor
</Link>
```

You may also edit `src/pages/HomePage.css` if you need to adjust spacing.

### Step 4 — Verify the feature

- Open the homepage and confirm the button appears.
- Click it and confirm it navigates to the advisor page.
- Resize the browser to a mobile width and confirm the layout still works.

### Step 5 — Run the tests

```bash
npm test                 # default suite — should pass
npm run test:assignment  # assignment tests — should now pass
```

### Step 6 — Review your changes

```bash
git diff
git status
```

### Step 7 — Stage and commit

```bash
git add src/pages/HomePage.tsx
git add src/pages/HomePage.css   # only if you changed it
git commit -m "Add Contact an Advisor button to homepage"
```

### Step 8 — Push the branch

```bash
git push origin feature/WEB-104-contact-advisor
```

### Step 9 — Open a pull request

1. Go to the repository on GitHub.
2. Click **Compare & pull request**.
3. Set the base branch to **main**.
4. Fill in the pull-request template completely.
5. Reference **WEB-104** in the description.
6. Submit the pull request.

### Step 10 — Review a classmate's pull request

1. Open a pull request submitted by a classmate.
2. Compare their changes against the acceptance criteria.
3. Leave a constructive comment, approve the pull request, or request changes.

---

## 10. Testing Commands

| Command | Purpose |
|---|---|
| `npm test` | Run the default test suite (excludes assignment tests) |
| `npm run test:watch` | Run tests in watch mode during development |
| `npm run test:assignment` | Run the WEB-104 acceptance-criteria tests |

The default test suite passes on the starter `main` branch.  
The assignment test suite fails until the button is added.

---

## 11. Pull Request Instructions

Use the branch name:

```
feature/WEB-104-contact-advisor
```

Recommended commit message:

```
Add Contact an Advisor button to homepage
```

Complete the pull-request template, including:
- Jira ticket reference (WEB-104)
- Files changed
- Testing steps performed
- All acceptance-criteria checkboxes

---

## 12. Troubleshooting

**The dev server will not start.**  
Run `npm ci` to ensure dependencies are installed, then try `npm run dev` again.

**I accidentally made changes on main.**  
See [docs/INSTRUCTOR_GUIDE.md](docs/INSTRUCTOR_GUIDE.md) for recovery steps.

**`npm run test:assignment` still fails after adding the button.**  
Check that the link text is exactly `Contact an Advisor` (spelling and capitalisation matter) and that the `href` attribute resolves to `/contact-advisor`.

**Codespaces is not opening the preview automatically.**  
Click the **Ports** tab in the VS Code terminal panel and open port 5173 manually.

---

## 13. Vercel Readiness

The repository is ready for Vercel deployment. A `vercel.json` file is included to configure SPA routing.

See [docs/VERCEL_NEXT_WEEK.md](docs/VERCEL_NEXT_WEEK.md) for a walkthrough of the deployment exercise used in the next lesson.

---

## NPM Scripts Reference

| Script | Command |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run format` | Format source files with Prettier |
| `npm run format:check` | Check formatting without writing changes |
| `npm test` | Run default tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:assignment` | Run WEB-104 assignment tests |