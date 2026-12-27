# Skill: Tokrim Terminal Output Compressor

## Description
Compress bloated terminal, test, or build outputs down to essential errors, assertions, and summaries, saving 60-80% of agent context tokens.

## Tool Definition
- Tool: `compress_terminal_output`
- Parameters:
  - `text` (string): Raw terminal/build/test log output
  - `max_chars` (number, optional): Maximum characters to retain (default: 3000)

## Performance
- Preserves 100% of assertion errors and failure lines.
- Omits redundant progress logs and internal dependency stack traces.
