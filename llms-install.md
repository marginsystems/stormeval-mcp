# Installing StormEval MCP

This file guides AI coding agents (Cline, Claude Code, Cursor, Windsurf, Codex) through setting up the StormEval MCP server. It needs no account, API key or OAuth, except for `stormeval_check_quota` and `stormeval_submit_run`.

## Option 1: remote Streamable HTTP (recommended)

- Server name: `stormeval`
- Transport: Streamable HTTP
- URL: `https://stormeval.com/mcp`

```json
{
  "mcpServers": {
    "stormeval": {
      "url": "https://stormeval.com/mcp"
    }
  }
}
```

## Option 2: local stdio bridge

Needs Node.js 20 or newer.

```json
{
  "mcpServers": {
    "stormeval": {
      "command": "npx",
      "args": ["-y", "stormeval-mcp"]
    }
  }
}
```

Set `STORMEVAL_API_KEY` in `env` only if you want to check your judging quota or submit runs to the code review benchmark. Create the key at https://stormeval.com/account.

## Verification

Call `stormeval_list_models`. It should return the tracked models, each with a `latest_date` and a `status`.
