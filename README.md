# AutoCloud Deployment

A simple static website deployment project using GitHub Actions and Vercel.

## Project structure

Place your website files in the repository root:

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

The repository was initially empty when the workflows were added. Add your own `index.html`, CSS and JavaScript files before expecting CI validation or deployment to succeed.

## GitHub Actions

### Continuous Integration (CI)

`.github/workflows/ci.yml` runs on pushes and pull requests targeting `main`. It checks that `index.html` exists and validates the syntax of JavaScript files with Node.js.

### Continuous Deployment (CD)

`.github/workflows/deploy-vercel.yml` runs on pushes to `main` and can also be started manually from the Actions tab. It builds and deploys the site to Vercel using the Vercel CLI.

## Configure Vercel secrets

1. Create or import a project in Vercel and connect it to this GitHub repository (or use the same Vercel project you already created).
2. In Vercel, obtain the project ID and team/account (org) ID. Create a Vercel access token.
3. Open this GitHub repository and go to **Settings → Secrets and variables → Actions → New repository secret**.
4. Add these three secrets exactly:

| Secret name | Value |
|---|---|
| `VERCEL_TOKEN` | Your Vercel access token |
| `VERCEL_ORG_ID` | Your Vercel team/account ID |
| `VERCEL_PROJECT_ID` | Your Vercel project ID |

Do not commit these values to source files or share them in chat.

If these secrets are not configured, the deployment workflow safely skips the deployment step and reports a warning. Configure all three to enable deployment.

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension for a local development server.

## Notes

- The workflows target the `main` branch.
- CI checks basic file presence and JavaScript syntax; it does not replace browser testing or accessibility, responsive-design, and visual checks.
- For a plain HTML/CSS/JavaScript site, Vercel can serve the project as a static site. Ensure the Vercel project's root directory and framework/build settings match your project.
