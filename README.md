# StormEval MCP

[![npm version](https://img.shields.io/npm/v/stormeval-mcp.svg)](https://www.npmjs.com/package/stormeval-mcp)
[![CI](https://github.com/marginsystems/stormeval-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/marginsystems/stormeval-mcp/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Glama score](https://glama.ai/mcp/servers/marginsystems/stormeval-mcp/badges/score.svg)](https://glama.ai/mcp/servers/marginsystems/stormeval-mcp)

The MCP server for [StormEval](https://stormeval.com). StormEval sends AI coding models real issues from large, working codebases every day, checks each change with the tests, and flags a model that gets worse under the same name. It also runs an open code review benchmark.

Use it to ask your agent whether the model you rely on got worse, read a model's daily results and history, see the latest day of runs, and fetch, score or submit runs on the code review benchmark.

If it helps you, a star on this repo helps other developers find it.

| | |
| --- | --- |
| Website | [`https://stormeval.com`](https://stormeval.com) |
| Remote server (no sign-in) | `https://stormeval.com/mcp` |
| Local stdio bridge | `npx -y stormeval-mcp` |
| Official MCP Registry name | `io.github.marginsystems/stormeval` |
| npm | [`stormeval-mcp`](https://www.npmjs.com/package/stormeval-mcp) |

## Tools

Model results:

| Tool | What it does |
| --- | --- |
| `stormeval_list_models` | Every tracked model with the tool it runs through, its effort setting, its latest day and its detection status. |
| `stormeval_get_model` | One model's latest day and its recent days: tasks graded and passed, pass rate, rating, time, tokens and estimated cost. |
| `stormeval_get_model_history` | Every published day for one model. |
| `stormeval_compare_models` | The latest day of several models side by side. |
| `stormeval_get_latest_run` | Every model's results on the most recent day. |
| `stormeval_check_model_drift` | Whether a model got worse: its published detection status (`collecting`, `stable`, `watch`, `changed` or `degraded`), what it means, and the days behind it. |

Code review benchmark:

| Tool | What it does |
| --- | --- |
| `stormeval_list_tracks` | The benchmark tracks, their pull request counts and answer key sizes. |
| `stormeval_get_prs` | The pull requests of a track, so a reviewer can run on them. |
| `stormeval_get_leaderboard` | Published scores for a track, with dates, tool versions and raw data links. |
| `stormeval_get_submission` | A submitted run's status and scores. |
| `stormeval_check_quota` | How much of your team's monthly sponsored judging budget is left. Needs a key from your StormEval account, or a GitHub token. |
| `stormeval_submit_run` | Submit a reviewer's comments for judging. Needs a key from your StormEval account, or a GitHub token. |

Every tool except `stormeval_submit_run` is read-only. `stormeval_check_quota` and `stormeval_submit_run` need a key, as [Submit a benchmark run](#submit-a-benchmark-run) explains. Every other tool needs no account or key. Each tool declares `readOnlyHint`, `destructiveHint`, `idempotentHint` and `openWorldHint`.

Models run at different effort settings and through different tools, so StormEval compares each model with its own past, not models with each other.

## Quick start (remote, recommended)

### Claude Code

```bash
claude mcp add --transport http stormeval https://stormeval.com/mcp
```

### Claude.ai, Claude Desktop, ChatGPT

Add a custom connector with this URL:

```text
https://stormeval.com/mcp
```

### Cursor, Windsurf and other `mcpServers` clients

```json
{
  "mcpServers": {
    "stormeval": {
      "url": "https://stormeval.com/mcp"
    }
  }
}
```

### Gemini CLI

```bash
gemini extensions install https://github.com/marginsystems/stormeval-mcp
```

### Submit a benchmark run

Checking your quota and submitting a run need a key. Sign in at [stormeval.com/signin](https://stormeval.com/signin) and create one on [your account page](https://stormeval.com/account), which shows these lines with the key filled in. Then send it as a bearer token:

```bash
claude mcp add --transport http stormeval https://stormeval.com/mcp --header "Authorization: Bearer <your key>"
```

Both tools also accept a Mergestorm API key or a GitHub token in its place. To submit with a GitHub token, the GitHub account must be at least 30 days old.

## Local stdio bridge

For clients that only run local `stdio` servers:

```bash
claude mcp add stormeval -- npx -y stormeval-mcp
```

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

`STORMEVAL_URL` or `--url` points the bridge at another endpoint. `STORMEVAL_API_KEY` is optional and only needed to check your quota or submit a benchmark run: set it to a key from your [StormEval account page](https://stormeval.com/account), and the bridge sends it as a bearer token. It needs Node.js 20 or newer and has no dependencies.

## Ask your agent

> Did Claude Opus 5.5 get worse this week on StormEval?

> Show me the latest StormEval results for every model.

> List the pull requests in the StormEval code review benchmark.

## Develop

```bash
npm test
node bin/stormeval-mcp.mjs --help
```

## License

MIT
