# Student Activity Guide — WEB-104: Add Contact an Advisor Button

**Time:** 20 minutes  
**Branch:** `feature/WEB-104-contact-advisor`  
**File to edit:** `src/pages/HomePage.tsx`

---

## Before You Start

Make sure the application is running in Codespaces. If it is not, open the terminal and run:

```bash
npm run dev
```

The application should be visible at the forwarded port URL.

---

## Checkpoint 1: Create the Branch

**What to do:**

1. Open the terminal in Codespaces.
2. Create the feature branch:
   ```bash
   git checkout -b feature/WEB-104-contact-advisor
   ```
3. Confirm you are on the correct branch:
   ```bash
   git branch
   ```
   You should see `* feature/WEB-104-contact-advisor`.
4. Identify the file you need to change: `src/pages/HomePage.tsx`.

**How to know you are ready to move on:**  
The terminal prompt shows `feature/WEB-104-contact-advisor` and the application loads in the browser.

**Troubleshooting:**
- If `git checkout` says "not a git repository," make sure you are inside the project folder.
- If you cannot run `npm run dev`, run `npm ci` first to install dependencies.

---

## Checkpoint 2: Build and Test

**What to do:**

1. Open `src/pages/HomePage.tsx` in the editor.
2. Find the `TODO (WEB-104)` comment inside the hero section.
3. Add a link that navigates to `/contact-advisor` and is labeled exactly **"Contact an Advisor"**.

   Here is one way to do it:
   ```tsx
   <Link to="/contact-advisor" className="btn btn--outline hero__cta">
     Contact an Advisor
   </Link>
   ```
   If `Link` is not already imported, add it to the import line at the top:
   ```tsx
   import { Link } from 'react-router-dom'
   ```

4. Save the file and check the browser. The button should appear in the hero section.
5. Click the button and confirm it opens the advisor contact page.
6. Resize the browser to a narrow width (under 640 px) and confirm the layout still looks reasonable.

**Compare your work against the acceptance criteria:**

| Criterion | Met? |
|---|---|
| Button appears on the homepage | ☐ |
| Button is labeled exactly "Contact an Advisor" | ☐ |
| Clicking it opens the advisor contact page | ☐ |
| Works on desktop width | ☐ |
| Works on mobile width | ☐ |
| Follows the existing visual style | ☐ |

**Troubleshooting:**
- If the button appears but clicking it shows a blank page or a 404, double-check the `to="/contact-advisor"` path.
- If the import line causes an error, check that it reads `import { Link } from 'react-router-dom'`.
- If the button style looks wrong, compare the `className` values with other buttons on the page.

---

## Checkpoint 3: Commit and Push

**What to do:**

1. Review what changed:
   ```bash
   git diff
   git status
   ```
2. Run the default tests:
   ```bash
   npm test
   ```
   All tests should pass.
3. Run the assignment tests:
   ```bash
   npm run test:assignment
   ```
   All three tests should now pass.
4. Stage your changes:
   ```bash
   git add src/pages/HomePage.tsx
   ```
   If you also changed `HomePage.css`, stage that too:
   ```bash
   git add src/pages/HomePage.css
   ```
5. Commit with a descriptive message:
   ```bash
   git commit -m "Add Contact an Advisor button to homepage"
   ```
6. Push the branch:
   ```bash
   git push origin feature/WEB-104-contact-advisor
   ```

**Troubleshooting:**
- If `npm run test:assignment` still fails, confirm the link text is exactly `Contact an Advisor` with correct capitalisation and no extra spaces.
- If `git push` is rejected, confirm your branch name is spelled correctly.

---

## Checkpoint 4: Open the Pull Request

**What to do:**

1. Go to the repository page on GitHub.
2. A yellow banner should appear: "Your branch had recent pushes." Click **Compare & pull request**.
3. Confirm the base branch is **main** and the compare branch is your feature branch.
4. Fill in every section of the pull-request template:
   - Reference **WEB-104** in the Jira ticket field.
   - List the files you changed.
   - Describe the testing steps you completed.
   - Check each acceptance-criteria checkbox that you have verified.
   - Add a screenshot or describe what you saw in the browser.
5. Submit the pull request.

**Troubleshooting:**
- If the yellow banner does not appear, click **Pull requests** → **New pull request** and select your branch manually.
- If you cannot check the acceptance-criteria boxes, edit the description after creating the pull request.

---

## Checkpoint 5: Review

**What to do:**

1. Ask a classmate to share the URL of their pull request, or find one in the **Pull requests** tab.
2. Click **Files changed** and read the diff.
3. Compare the change with the acceptance criteria:
   - Does the button text say exactly "Contact an Advisor"?
   - Does the link point to `/contact-advisor`?
   - Does the pull-request description include testing evidence?
4. Choose one of the following:
   - **Approve** — if everything looks correct and the description is complete.
   - **Request changes** — if something needs to be fixed, explaining clearly what to do.
   - **Comment** — if you have a question but do not want to block the merge.
5. Write at least one constructive comment before submitting your review.

**Example constructive comments:**
- "The button appears correctly, but I notice it links to `/programs` rather than `/contact-advisor`."
- "Could you add the testing steps you completed to the pull-request description?"
- "The button looks great! One suggestion: the spacing between the two buttons could be slightly larger on mobile."

**Troubleshooting:**
- If you are unsure whether to approve or request changes, see [docs/CODE_REVIEW_CHECKLIST.md](CODE_REVIEW_CHECKLIST.md).
- Avoid vague feedback like "looks good." Explain why it looks good.
