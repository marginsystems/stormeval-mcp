# Security Policy

## Supported versions

Security fixes go to the latest `stormeval-mcp` on npm and to the hosted endpoint at `https://stormeval.com/mcp`.

## How it works

- The hosted endpoint needs no account or API key for the tools that read results StormEval already publishes. `stormeval_check_quota` is also read-only, but it reads your own team's quota, so it needs a key from your StormEval account, a Mergestorm API key or a GitHub token.
- `stormeval_submit_run` is the only tool that writes. It needs one of the same credentials and adds a run to the public code review benchmark.
- The stdio bridge forwards JSON-RPC messages to the endpoint and nothing else. It sends `STORMEVAL_API_KEY` as a bearer token only when you set it.
- Every tool declares `readOnlyHint`, `destructiveHint`, `idempotentHint` and `openWorldHint`.

## Reporting a vulnerability

Do not open a public issue for a vulnerability. Email `contact@mergestorm.ai` with steps to reproduce.
