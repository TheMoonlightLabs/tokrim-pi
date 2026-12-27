/**
 * Tokrim: Intelligent Terminal & Log Output Compressor for Coding Agents
 * Condenses massive CI/build/test dumps, stack traces, and compiler logs
 * into concise, high-signal excerpts to prevent agent token exhaustion.
 */

export function compressOutput(rawText, options = {}) {
  const maxLines = options.maxLines || 50;
  const maxChars = options.maxChars || 4000;

  if (!rawText || typeof rawText !== "string") {
    return { compressed: "", originalChars: 0, compressedChars: 0, reductionPct: "0%" };
  }

  const originalChars = rawText.length;
  if (originalChars <= maxChars) {
    return { compressed: rawText, originalChars, compressedChars: originalChars, reductionPct: "0%" };
  }

  const lines = rawText.split("\n");
  const importantLines = [];
  const noisePatterns = [
    /^\s*at\s+.*node_modules\//i,
    /^\s*Downloading/i,
    /^\s*Progress\s*:/i,
    /^\s*Fetching/i,
    /^\s*\[\s*\d+%\s*\]/i
  ];

  const failurePatterns = [
    /error/i,
    /fail/i,
    /fatal/i,
    /exception/i,
    /assert/i,
    /warning/i,
    /diff/i,
    /expected/i,
    /received/i,
    /line \d+/i
  ];

  // Head lines
  const headCount = Math.min(10, lines.length);
  for (let i = 0; i < headCount; i++) {
    importantLines.push({ index: i, text: lines[i] });
  }

  // Scan body for high-signal lines (errors, failures, summaries)
  const tailCount = Math.min(25, lines.length);
  const tailStart = Math.max(headCount, lines.length - tailCount);

  for (let i = headCount; i < tailStart; i++) {
    const line = lines[i];
    if (noisePatterns.some(p => p.test(line))) continue;
    if (failurePatterns.some(p => p.test(line))) {
      importantLines.push({ index: i, text: line });
    }
  }

  // Tail lines (typically contain results & summaries)
  for (let i = tailStart; i < lines.length; i++) {
    importantLines.push({ index: i, text: lines[i] });
  }

  // Dedup and sort
  importantLines.sort((a, b) => a.index - b.index);

  let output = "";
  let lastIndex = -1;

  for (const item of importantLines) {
    if (lastIndex !== -1 && item.index > lastIndex + 1) {
      output += `\n... [tokrim: omitted ${item.index - lastIndex - 1} lines of repetitive output] ...\n`;
    }
    output += item.text + "\n";
    lastIndex = item.index;
    if (output.length >= maxChars) {
      output += `\n... [tokrim: output truncated at ${maxChars} chars limit] ...\n`;
      break;
    }
  }

  const compressedChars = output.length;
  const reduction = Math.round((1 - compressedChars / originalChars) * 100);

  return {
    compressed: output.trim(),
    originalChars,
    compressedChars,
    reductionPct: `${Math.max(0, reduction)}%`
  };
}
