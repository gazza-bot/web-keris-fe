# Git

## Branches

Use:

```txt
<type>/<ticket-id>-<short-description>
```

## Commits

Use Conventional Commits:

```txt
<type>(<scope>): <summary>
```

## Rules

- One logical change per commit.
- Do not commit `.env`, `node_modules`, `.next`, or editor files.
- Do not rewrite shared history without explicit approval.
- Before pushing, run `npm run format:write` and `npm run lint` (enforced via `.githooks/pre-push`).
