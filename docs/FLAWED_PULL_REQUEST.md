# Flawed Pull Request Exercise

This is a classroom exercise in identifying problems in a pull request before they are merged.

Below is a fictional pull request submitted for WEB-104. It contains several problems. Your task is to find them.

---

## The Pull Request

**Title:** Updates

**Branch:** `fix/advisor`

**Description:**

> Jira ticket: —
>
> I made the change. The button is there now. Should be good to merge.
>
> Testing: none listed
>
> Acceptance criteria:
> - [x] The button appears on the homepage.
> - [x] The button is labeled "Contact an Advisor."
> - [ ] The button opens the advisor contact page.
> - [x] The feature works on desktop and mobile.
> - [x] The feature follows the existing visual style.

---

## The Diff

**`src/pages/HomePage.tsx`** (changed)

```diff
+import { Link } from 'react-router-dom'

  <a href="/programs" className="btn btn--secondary hero__cta">
    Explore Programs
  </a>
+ <Link to="/programs" className="btn btn--secondary hero__cta">
+   Contact an Advisor
+ </Link>
```

**`src/components/Footer.tsx`** (changed)

```diff
- <p className="site-footer__note">
-   This site is a teaching demonstration for software development coursework.
- </p>
+ <p className="site-footer__note">
+   © 2025 Riverside Community College
+ </p>
```

**Commit message:** `Fixed things`

---

## Your Task

Answer the following questions individually or with a partner.

### 1. Identify at least three problems

List every problem you can find in this pull request. For each one, explain why it is a problem.

<details>
<summary>Hint (read only after you have tried)</summary>

Problems include:
- The pull-request **title** ("Updates") does not describe what changed.
- The **Jira ticket** is missing — there is no reference to WEB-104.
- The **commit message** ("Fixed things") is vague and unhelpful.
- There is **no testing evidence** — no steps, no screenshots.
- Acceptance criterion 3 (button opens advisor page) is **not checked**.
- An **unrelated file** was changed (`Footer.tsx`), which is not part of WEB-104.
- The button uses the **wrong destination** — `to="/programs"` instead of `to="/contact-advisor"`.

</details>

---

### 2. Decide: approve or request changes?

Based on what you found, would you approve this pull request, request changes, or leave a comment?  
Explain your reasoning.

---

### 3. Write one constructive review comment

Choose the most important problem and write a review comment that:
- Identifies the specific issue.
- Explains why it matters.
- Suggests what the author should do to fix it.

**Example (about a different problem):**

> "The button appears correctly, but it currently links to the Programs page rather than the advisor page. The acceptance criterion says it should open `/contact-advisor`. Could you update the `to` prop?"

---

### 4. What evidence is still needed?

Before this pull request could be approved, what additional information would you need to see in the description?

---

## Instructor Notes

Run the `scripts/create-flawed-pr-demo.sh` script to create a live version of this flawed pull request on your own branch for a more realistic demonstration. See the script for instructions.
