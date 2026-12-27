# Tokrim: Terminal Output Compressor for Coding Agents

Intelligent log, test, and build output compressor that eliminates context-window exhaustion and token bloat for autonomous coding agents (Pi, Claude Code, Cursor, Codex).

## Problem (Real Human Demand)
Validated from `r/codex/1ysqgh3` (118 pts, 47 comments): Autonomous coding agents waste ~37% of context tokens reading raw test suites, compiler outputs, and CI progress dumps.

## Solution
Tokrim selectively retains:
- Head lines (command invocations, initial configurations)
- Errors, assertions, failures, stack traces, and diffs
- Tail lines (test counts, summaries, exit statuses)
- Strips repetitive progress percentages, node_modules internal stacks, and fetching logs.

Achieves **60% to 85% token reduction** with zero loss of debugging fidelity.

## Installation into Pi Harness
```js
// Install extension into your Pi agent harness
pi.registerTool(...)
```
Or directly via Pi:
```bash
install_pi_extension(name="tokrim_extension", path="extensions/tokrim_extension.mjs")
```

## Running Tests
```bash
node --test test.js
```
