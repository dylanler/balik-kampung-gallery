export interface CodeToken {
  type: 'plain' | 'comment' | 'string' | 'number' | 'keyword' | 'brush';
  value: string;
}

const KEYWORDS = new Set([
  'async',
  'await',
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'default',
  'do',
  'else',
  'export',
  'false',
  'finally',
  'for',
  'function',
  'if',
  'import',
  'in',
  'let',
  'new',
  'null',
  'of',
  'return',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'typeof',
  'undefined',
  'var',
  'while',
]);

const BRUSH_IDENTIFIERS = new Set([
  'brush',
  'createCanvas',
  'background',
  'translate',
  'rotate',
  'scale',
  'push',
  'pop',
  'noLoop',
  'randomSeed',
  'noiseSeed',
  'angleMode',
  'WEBGL',
  'DEGREES',
  'RADIANS',
  'setup',
  'draw',
]);

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b|\b[A-Za-z_$][A-Za-z0-9_$]*\b)/g;

export function tokenizeJsLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let lastIndex = 0;

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ type: 'plain', value: line.slice(lastIndex, idx) });
    }
    const text = match[0];
    if (text.startsWith('//') || text.startsWith('/*')) {
      tokens.push({ type: 'comment', value: text });
    } else if (text.startsWith('"') || text.startsWith("'") || text.startsWith('`')) {
      tokens.push({ type: 'string', value: text });
    } else if (/^\d/.test(text)) {
      tokens.push({ type: 'number', value: text });
    } else if (KEYWORDS.has(text)) {
      tokens.push({ type: 'keyword', value: text });
    } else if (BRUSH_IDENTIFIERS.has(text)) {
      tokens.push({ type: 'brush', value: text });
    } else {
      tokens.push({ type: 'plain', value: text });
    }
    lastIndex = idx + text.length;
  }

  if (lastIndex < line.length) {
    tokens.push({ type: 'plain', value: line.slice(lastIndex) });
  }
  return tokens;
}
