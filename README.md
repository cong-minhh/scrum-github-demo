# SCRUM GitHub Demo Repository (Disposable Training Repo)

This is a **local disposable demo repository** for **Agile Development Training Part 2 (Jira & Sprint Management)**.

> Never connect a live production repository to your Jira Cloud training site.

## How Jira & GitHub Connect via Work Item Keys

Jira's **GitHub for Atlassian** integration automatically links development activity to Jira work items whenever you include the **Jira key** (e.g., `SCRUM-8`) in:

1. **Branch name**: `feat/SCRUM-8-login-email-validation`
2. **Commit message**: `SCRUM-8: validate email format before enabling login submit`
3. **Pull Request title**: `[SCRUM-8] Add email format validation on login`

## Local Verification Commands

```powershell
node --test
```
