# Vercel Deployment — Next Week's Lesson

This document prepares you for the next lesson, where you will deploy the college website to Vercel and see the complete GitHub → Vercel workflow in action.

**You do not need to do anything in Vercel this week.** Read this document to understand what is coming.

---

## How GitHub Connects to Vercel

Vercel integrates directly with GitHub. Once you connect your repository:

1. Every **push to any branch** triggers a **preview deployment** — a temporary live URL where you can test the branch before it is merged.
2. Every **merge to main** triggers a **production deployment** — the live site that everyone sees.

This means a pull request automatically gets its own URL. Reviewers can click a link in the pull request and see the feature running live before approving the merge.

---

## Preview vs Production Deployments

| | Preview | Production |
|---|---|---|
| **Triggered by** | Push to any branch | Merge to main |
| **URL** | Unique per deployment (e.g., `my-site-abc123.vercel.app`) | Fixed (e.g., `my-site.vercel.app`) |
| **Purpose** | Testing a feature before merge | The site users actually visit |
| **Lifetime** | Kept for a configurable period | Updated on every production deploy |

---

## Next Week's Workflow

```
Pull Request on GitHub
        │
        ▼
Vercel Preview Deployment (automatic)
        │
        ▼
Testing the preview URL
        │
        ▼
Approval and Merge to main
        │
        ▼
Vercel Production Deployment (automatic)
        │
        ▼
Live site updated
```

---

## The vercel.json File

This repository already includes a `vercel.json` file:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

This tells Vercel to send all URLs to `index.html`, which is required for single-page applications that use client-side routing (like this one using React Router). Without this rule, refreshing the page on `/contact-advisor` would return a 404.

---

## Checklist: Validating the Feature in a Vercel Preview

Use this checklist during next week's lesson to confirm the WEB-104 feature is working in the preview deployment:

- [ ] The Vercel preview URL loads the homepage.
- [ ] The "Contact an Advisor" button is visible in the hero section.
- [ ] Clicking the button navigates to the advisor contact page.
- [ ] Refreshing the browser on `/contact-advisor` does not return a 404.
- [ ] The layout looks correct on a mobile screen (use browser developer tools).
- [ ] The layout looks correct on a desktop screen.

---

## Deploying to Vercel (Next Week)

You will complete these steps during class:

1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub account.
2. Click **Add New → Project**.
3. Select the `college-website` repository.
4. Accept the default settings (Vercel detects Vite automatically).
5. Click **Deploy**.

No additional configuration is needed. The `vercel.json` file handles SPA routing, and the build command (`npm run build`) and output directory (`dist`) are detected automatically.

---

## No Secrets Required

This application has no backend, no API keys, and no environment variables. Deployment requires zero configuration beyond linking the repository.

---

## Further Reading

- [Vercel documentation](https://vercel.com/docs) — getting started guide
- [Vite deployment guide](https://vitejs.dev/guide/static-deploy.html) — official notes on deploying a Vite app
