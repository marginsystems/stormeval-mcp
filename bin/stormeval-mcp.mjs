#!/usr/bin/env node
import { DEFAULT_MCP_URL, PACKAGE_VERSION, resolveConfig, runStdioBridge } from "../src/bridge.mjs";

const HELP = `stormeval-mcp v${PACKAGE_VERSION}
Stdio MCP bridge for StormEval (${DEFAULT_MCP_URL})

Usage:
  npx -y stormeval-mcp [--url <url>]

Environment:
  STORMEVAL_URL      Override the MCP endpoint URL (default: ${DEFAULT_MCP_URL})
  STORMEVAL_API_KEY  Optional key from https://stormeval.com/account, for stormeval_check_quota and stormeval_submit_run

Clients that support remote Streamable HTTP servers can connect to ${DEFAULT_MCP_URL} directly.
Every other tool works without an account or API key.
`;

try {
  const cfg = resolveConfig({ argv: process.argv.slice(2), env: process.env });
  if (cfg.showHelp) process.stderr.write(HELP);
  else if (cfg.showVersion) process.stdout.write(`${PACKAGE_VERSION}\n`);
  else await runStdioBridge({ input: process.stdin, output: process.stdout, errorOut: process.stderr, url: cfg.url, apiKey: cfg.apiKey });
} catch (err) {
  process.stderr.write(`stormeval-mcp: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exitCode = 1;
}
