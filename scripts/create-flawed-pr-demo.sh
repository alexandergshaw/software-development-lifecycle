#!/usr/bin/env bash
# ============================================================
# INSTRUCTOR DEMONSTRATION SCRIPT — DO NOT RUN AS A STUDENT
#
# This script creates a deliberately flawed branch for use
# during the WEB-104 code-review exercise. It introduces
# intentional mistakes so students can identify them.
#
# What it does:
#   1. Verifies the working tree is clean.
#   2. Creates the branch demo/flawed-contact-advisor.
#   3. Adds an intentionally incorrect button.
#   4. Makes an unrelated change to Footer.tsx.
#   5. Commits with a vague message ("Fixed things").
#   6. Prints instructions for pushing and opening the PR.
#
# What it does NOT do:
#   - Push to GitHub (you decide when to push).
#   - Modify the main branch.
#   - Run tests.
#
# Usage:
#   bash scripts/create-flawed-pr-demo.sh
#
# Intended for: instructor use in GitHub Codespaces (Linux/bash).
# ============================================================

set -euo pipefail

DEMO_BRANCH="demo/flawed-contact-advisor"
HOMEPAGE="src/pages/HomePage.tsx"
FOOTER="src/components/Footer.tsx"

# ── 1. Confirm we are in the right directory ─────────────────
if [ ! -f "package.json" ]; then
  echo "ERROR: Run this script from the repository root." >&2
  exit 1
fi

# ── 2. Confirm the working tree is clean ─────────────────────
if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "ERROR: Your working tree has uncommitted changes." >&2
  echo "Please commit or stash your changes before running this script." >&2
  exit 1
fi

# ── 3. Confirm we are not on main ────────────────────────────
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" = "main" ]; then
  echo "ERROR: You are on main. This script must be run from a non-main branch." >&2
  echo "The script will not modify main." >&2
  exit 1
fi

# ── 4. Create the demo branch from main ──────────────────────
echo ""
echo "Creating branch: $DEMO_BRANCH"
git checkout main
git checkout -b "$DEMO_BRANCH"

# ── 5. Add an intentionally wrong button to the homepage ─────
# The button uses the wrong destination (/programs instead of /contact-advisor)
# and uses the wrong CSS class (btn--secondary instead of btn--outline).
python3 - <<'PYEOF'
import re

with open("src/pages/HomePage.tsx", "r") as f:
    content = f.read()

# Insert the flawed button just after the "Explore Programs" anchor
flawed_button = '''          {/* Flawed button — intentionally wrong href for demo purposes */}
          <a href="/programs" className="btn btn--secondary hero__cta">
            Contact an Advisor
          </a>'''

# Find the TODO comment block and replace it with the flawed button
todo_pattern = r'\s+\{/\*\s*\n\s+\* TODO \(WEB-104\):.*?\*/\s*\}'
replacement = "\n" + flawed_button
new_content = re.sub(todo_pattern, replacement, content, flags=re.DOTALL)

with open("src/pages/HomePage.tsx", "w") as f:
    f.write(new_content)

print("  Modified: src/pages/HomePage.tsx (flawed button added)")
PYEOF

# ── 6. Make an unrelated change to Footer.tsx ────────────────
python3 - <<'PYEOF'
with open("src/components/Footer.tsx", "r") as f:
    content = f.read()

# Change the footer note text — unrelated to WEB-104
old_text = "This site is a teaching demonstration for software development coursework."
new_text = "© 2025 Riverside Community College. All rights reserved."
new_content = content.replace(old_text, new_text)

with open("src/components/Footer.tsx", "w") as f:
    f.write(new_content)

print("  Modified: src/components/Footer.tsx (unrelated change)")
PYEOF

# ── 7. Stage both files ───────────────────────────────────────
git add "$HOMEPAGE" "$FOOTER"

# ── 8. Commit with a vague message ───────────────────────────
git commit -m "Fixed things"

# ── 9. Print instructions ─────────────────────────────────────
echo ""
echo "============================================================"
echo "  DEMO BRANCH CREATED: $DEMO_BRANCH"
echo "============================================================"
echo ""
echo "To push the branch and open a pull request:"
echo ""
echo "  git push origin $DEMO_BRANCH"
echo ""
echo "Then go to GitHub, click 'Compare & pull request',"
echo "and create the PR with:"
echo "  Title:        Updates"
echo "  Description:  (leave empty or minimal)"
echo ""
echo "Students will use docs/FLAWED_PULL_REQUEST.md to review it."
echo ""
echo "To clean up after the demo:"
echo "  git checkout main"
echo "  git branch -D $DEMO_BRANCH"
echo "  # Also delete the remote branch on GitHub if you pushed it."
echo "============================================================"
