# Instructor Guide — WEB-104: Add Contact an Advisor Button

---

## Lesson Overview

Students implement a single feature on a real React codebase, then move their work through the complete GitHub development workflow. The lesson connects directly to Jira concepts introduced in the previous session.

**Total time:** 30 minutes (demo + activity)  
**Class format:** Live demonstration followed by individual or paired work  
**Prerequisites:** Students have completed the Jira lesson and understand user stories, tickets, and acceptance criteria.

---

## Prerequisite Knowledge

Students should arrive knowing how to:
- Read a Jira user story and identify acceptance criteria.
- Explain why acceptance criteria matter before coding begins.
- Navigate a GitHub repository (view files, commits, and branches).

---

## Recommended 30-Minute Teaching Timeline

| Time | Activity |
|---|---|
| 0:00 – 0:03 | Connect the lesson to Jira: show the WEB-104 ticket |
| 0:03 – 0:08 | Demo: create branch, run the app, identify the file to change |
| 0:08 – 0:13 | Demo: implement the feature, verify in browser |
| 0:13 – 0:17 | Demo: run tests, stage, commit, push |
| 0:17 – 0:20 | Demo: open pull request, fill in template |
| 0:20 – 0:28 | Students complete the activity independently or in pairs |
| 0:28 – 0:30 | Debrief and preview next week's Vercel lesson |

---

## Suggested Talking Points

### Connecting Jira to GitHub

> "Last week we created a Jira ticket for WEB-104. Today that ticket moves from the backlog to 'In Progress.' Our first step is to create a branch so our work is isolated from the main codebase."

### Why branches matter

> "The main branch is treated as production-ready code. If every developer committed directly to main, one mistake could take down the site for everyone. Branches let us experiment safely."

### Why commit messages matter

> "Six months from now, you or a colleague will read the git log trying to understand why something changed. A message like 'Fixed things' tells you nothing. A message like 'Add Contact an Advisor button to homepage' tells you exactly what changed and why."

### What a pull request is

> "A pull request is a formal request to merge your branch into main. It is also a conversation — the place where the team reviews the code before it becomes part of the product."

### What automated checks do

> "The CI workflow runs our tests and linter automatically. If any check fails, the pull request shows a red indicator. But notice: passing automated checks does not guarantee the feature is correct. A human reviewer still needs to verify the behaviour."

---

## Questions to Ask Students

During the demonstration, pause and invite responses:

1. **What could happen if a developer changed main directly?**  
   *Expected:* Their changes could break the site for everyone; there is no code review; mistakes are harder to roll back.

2. **Why should the branch name reference the Jira ticket?**  
   *Expected:* It makes it easy to trace a branch back to its original requirement; the assignment-check workflow uses the branch name to trigger the right tests.

3. **Which commit message would be more useful six months later: "Fixed things" or "Add Contact an Advisor button to homepage"?**  
   *Expected:* The descriptive one. Ask a student to explain why.

4. **What evidence should a reviewer expect before approving a pull request?**  
   *Expected:* Screenshot of the feature, testing steps, all acceptance criteria checked.

5. **Does passing automated checks guarantee the feature is correct?**  
   *Expected:* No. Automated tests check what the developer thought to test. A human reviewer verifies real behaviour.

---

## Demonstration Commands

Run these in order during the live demo:

```bash
# 1. Confirm we are on main (starter state, no button)
git branch
npm run dev    # show the homepage — no button

# 2. Create the feature branch
git checkout -b feature/WEB-104-contact-advisor
git branch     # confirm the branch

# 3. Edit HomePage.tsx — live code the solution
# (Add the Link component and import)

# 4. Show the button in the browser
# Verify desktop and mobile views

# 5. Run tests
npm test                   # should pass
npm run test:assignment    # should now pass

# 6. Stage and commit
git status
git diff
git add src/pages/HomePage.tsx
git commit -m "Add Contact an Advisor button to homepage"

# 7. Push
git push origin feature/WEB-104-contact-advisor

# 8. Open GitHub and show the pull-request template
```

---

## Activity Checkpoints

Use [docs/STUDENT_ACTIVITY.md](STUDENT_ACTIVITY.md) to guide students through five checkpoints. Circulate while students work and check in at each transition.

**Checkpoint 1** — Creating the branch (2 min)  
**Checkpoint 2** — Implementing and testing the feature (8 min)  
**Checkpoint 3** — Committing and pushing (4 min)  
**Checkpoint 4** — Opening the pull request (4 min)  
**Checkpoint 5** — Reviewing a classmate's pull request (6 min)  

---

## Common Student Mistakes

| Mistake | Symptom | Recovery |
|---|---|---|
| Working on main | `git branch` shows `* main` | See "Recovery Steps" below |
| Wrong link text | Assignment test fails with "unable to find role 'link' with name 'Contact an Advisor'" | Check exact capitalisation and spacing |
| Wrong href | Assignment test fails on the "links to /contact-advisor" check | Change `to="..."` to `to="/contact-advisor"` |
| Missing import for Link | TypeScript error: "Cannot find name 'Link'" | Add `import { Link } from 'react-router-dom'` |
| Committing extra files | `git status` shows unexpected changes | Use `git diff` to review; `git restore <file>` to discard |
| Vague commit message | — | Ask: "What would you want to read in the git log six months from now?" |
| Incomplete PR template | Missing testing evidence | Point to the template section and ask what testing they did |

---

## Recovery Steps: Student Accidentally Works on Main

If a student has made commits on main before creating a branch:

```bash
# Create the branch at the current commit
git checkout -b feature/WEB-104-contact-advisor

# Reset main to the last clean commit (the original starter)
git checkout main
git reset --hard HEAD~1   # adjust the number if there are multiple commits

# Switch back to the feature branch
git checkout feature/WEB-104-contact-advisor
```

Walk the student through this before they push anything.

---

## Backup Plan: Codespaces Unavailable

If GitHub Codespaces is unavailable:

1. Students must have Node.js 20+ installed locally.
2. Guide them through:
   ```bash
   git clone <repository-url>
   cd college-website
   npm ci
   npm run dev
   ```
3. The rest of the activity is identical.

If git is not available locally, students can:
- Use the GitHub web editor to add the button code directly on a branch.
- Create a pull request from the web interface.
- They will not be able to run local tests; the CI workflow will run the checks instead.

---

## Extension Activity (Early Finishers)

Ask early finishers to:
1. Open [docs/FLAWED_PULL_REQUEST.md](FLAWED_PULL_REQUEST.md) and complete the exercise there.
2. Open another classmate's pull request and leave a second review.
3. Explore the GitHub Actions tab and explain what each step in the CI workflow does.

---

## Simplified Path (Students Falling Behind)

If a student is stuck at Checkpoint 2:
1. Show them the `TODO (WEB-104)` comment directly.
2. Type the solution line by line with them.
3. Skip the CSS changes — the default styles are sufficient.
4. Have them complete Checkpoints 3–5 even if they needed help with the code.

The process is more important than the code for this lesson.

---

## Knowledge Check (3 Questions)

Ask these questions before dismissing the class:

1. **Why do developers create feature branches?**  
   *Answer:* To isolate changes from the main codebase so that work can be reviewed before it is merged, and so that mistakes do not affect the rest of the team.

2. **What should a good commit message describe?**  
   *Answer:* What changed and why — specific enough that someone reading the git log can understand the intent without looking at the code.

3. **What should determine whether a pull request is ready to merge?**  
   *Answer:* All acceptance criteria are verified, automated checks pass, and a human reviewer has confirmed the behaviour is correct.

---

## Closing Transition

> "Today we moved WEB-104 from Jira into a pull request on GitHub. Next week we will deploy that same pull request to a live URL using Vercel. You will see how a merge to main can automatically publish a new version of the site. See [docs/VERCEL_NEXT_WEEK.md](VERCEL_NEXT_WEEK.md) for a preview."
