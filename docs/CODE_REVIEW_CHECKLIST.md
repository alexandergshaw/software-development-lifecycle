# Code Review Checklist

Use this checklist when reviewing a pull request for WEB-104.

A helpful review is specific, constructive, and focused on whether the code meets the requirements — not on matters of personal style.

---

## 1. Ticket Alignment

- [ ] The pull-request description references the correct Jira ticket (WEB-104).
- [ ] The changes address the ticket's user story and nothing more.

**Ask yourself:** Does this PR do what the ticket asked?

---

## 2. Acceptance Criteria

Go through each criterion one at a time:

- [ ] **AC1** — A "Contact an Advisor" button appears on the homepage. *(Check the diff for the homepage file.)*
- [ ] **AC2** — The button is labeled exactly "Contact an Advisor." *(Check the exact text in the code.)*
- [ ] **AC3** — Selecting the button opens the advisor contact page. *(Check that `to` or `href` resolves to `/contact-advisor`.)*
- [ ] **AC4** — The feature works on desktop and mobile. *(Ask whether the author tested responsive behaviour.)*
- [ ] **AC5** — The button follows the existing visual style. *(Check that btn classes are used consistently.)*

---

## 3. Branch Naming

- [ ] The branch name starts with `feature/WEB-104`.
- [ ] The branch name is descriptive (e.g., `feature/WEB-104-contact-advisor`).

---

## 4. Commit Quality

- [ ] Commit messages describe what changed and why.
- [ ] There are no vague messages such as "Fixed things," "update," or "wip."
- [ ] Each commit represents a single logical change.

---

## 5. Scope of Changes

- [ ] The diff only modifies files required for WEB-104.
- [ ] No unrelated files were changed (e.g., the footer, the About page, package.json).

**If you see an unrelated change**, ask why it is included. Example comment:

> "This change also modifies `Footer.tsx`. Is that change required for WEB-104? If not, it is better to open a separate pull request for it."

---

## 6. Code Readability

- [ ] The code is easy to understand without extra explanation.
- [ ] Variable and component names follow the existing conventions.
- [ ] No unused imports or variables.

---

## 7. Automated Checks

- [ ] The CI workflow shows a green checkmark.
- [ ] The assignment-check workflow shows a green checkmark (if present).

**Remember:** Passing automated checks does not guarantee the feature is correct. They confirm the code compiles, the linter is happy, and the test assertions pass — not that the visual result is right.

---

## 8. Manual Testing Evidence

- [ ] The description includes steps the author took to test the feature.
- [ ] A screenshot or description of the running feature is included.

If evidence is missing, ask for it:

> "Could you add the testing steps you completed to the pull-request description? For example: which browsers did you test in, and did you check mobile width?"

---

## 9. Responsive Behaviour

- [ ] The author confirmed the layout works at a narrow screen width.
- [ ] If CSS was changed, confirm it does not break the layout at any size.

---

## 10. Pull-Request Documentation

- [ ] The PR title is descriptive.
- [ ] The summary of changes is clear.
- [ ] All acceptance-criteria checkboxes in the template are filled.
- [ ] The "Known Limitations" section is honest.

---

## Writing Constructive Comments

**Good examples:**

- "The button appears correctly, but it currently links to the Programs page rather than the advisor page."
- "Could you add the testing steps you completed to the pull-request description?"
- "This change also modifies the footer. Is that change required for WEB-104?"
- "The button label is 'Contact Advisor' rather than 'Contact an Advisor'. The assignment test checks for the exact text."

**Avoid:**

- "This is wrong." *(Explain what is wrong and how to fix it.)*
- "LGTM." *(Explain what you reviewed and why you are satisfied.)*
- "Why would you do it this way?" *(Ask as a genuine question: "I'm curious — is there a reason you chose X over Y?")*

---

## Final Decision

| Outcome | When to use |
|---|---|
| **Approve** | All acceptance criteria are met, tests pass, and the description is complete. |
| **Request changes** | Something must be fixed before this can be merged. Explain clearly what to change. |
| **Comment** | You have a question or suggestion but do not want to block the merge. |
