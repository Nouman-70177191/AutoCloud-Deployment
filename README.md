# AutoCloud Deployment

A static HTML, CSS and JavaScript website demonstrating Continuous Integration (CI) with GitHub Actions and Continuous Deployment (CD) to Vercel.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js
└── .github/
    └── workflows/
        ├── ci.yml
        └── deploy-vercel.yml
```

## How the CI/CD pipeline works

1. Edit the website locally and push changes to the `main` branch.
2. **CI** starts automatically. It checks that `index.html` exists and validates JavaScript syntax.
3. **CD** waits for the CI workflow to complete successfully on `main`.
4. If the Vercel credentials are configured, CD pulls the Vercel project settings, builds the production site and deploys it.
5. If CI fails, the deployment workflow does not deploy that commit.

The CI workflow also runs for pull requests targeting `main`; production deployment is only triggered after a successful CI run on `main`.

## One-time Vercel setup

1. Sign in to Vercel and create a project by importing this GitHub repository, or select the Vercel project you want to use.
2. Make sure the project root directory is the repository root. This is a plain static HTML/CSS/JavaScript site; no framework build command is required.
3. Get the Vercel access token, team/account ID (org ID), and project ID.
4. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret**.
5. Add these repository secrets using the exact names below:

| Secret | Value |
|---|---|
| `VERCEL_TOKEN` | Vercel access token |
| `VERCEL_ORG_ID` | Vercel team/account ID |
| `VERCEL_PROJECT_ID` | Vercel project ID |

Never commit these values to the repository or share them in chat. If a secret is missing or incorrect, the deployment job will fail and show an error so it can be fixed.

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension.

## Check workflow status

Open the repository's **Actions** tab to see CI and CD runs, job logs, and any errors.

## Notes

- Both workflows use the `main` branch.
- CI checks the entry-point file and JavaScript syntax; it does not replace browser testing or full visual, accessibility, or responsive testing.
- Production deployment requires a valid Vercel project and all three GitHub Actions secrets.
