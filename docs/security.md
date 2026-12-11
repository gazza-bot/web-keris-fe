# Security

## Rules

- Never commit secrets.
- Client env vars must use `NEXT_PUBLIC_`.
- Document env vars in `.env.example`.
- Do not store tokens in `localStorage`.
- Never log passwords, tokens, or PII.
- Validate server action/API input even if the client validates it.
