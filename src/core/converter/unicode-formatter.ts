/**
 * Unicode Text Formatter
 *
 * Converts plain text to Unicode styled characters for visual formatting
 * on platforms that don't support markdown (like LinkedIn posts)
 */

export type UnicodeStyle = 'sans-serif' | 'serif' | 'script';

// Unicode character ranges for different Math Bold styles
const UNICODE_STYLE_MAPS = {
  // Mathematical Bold Sans-Serif (𝗔𝗕𝗖) - clean, modern
  'sans-serif': {
    bold: {
      upper: 0x1D5D4, // A = U+1D5D4
      lower: 0x1D5EE, // a = U+1D5EE
      digits: 0x1D7EC, // 0 = U+1D7EC
    },
    italic: {
      upper: 0x1D608, // A = U+1D608
      lower: 0x1D622, // a = U+1D622
    },
    boldItalic: {
      upper: 0x1D63C, // A = U+1D63C
      lower: 0x1D656, // a = U+1D656
    },
  },
  // Mathematical Bold Serif (𝐀𝐁𝐂) - traditional, strong
  'serif': {
    bold: {
      upper: 0x1D400, // A = U+1D400
      lower: 0x1D41A, // a = U+1D41A
      digits: 0x1D7CE, // 0 = U+1D7CE
    },
    italic: {
      upper: 0x1D434, // A = U+1D434
      lower: 0x1D44E, // a = U+1D44E
    },
    boldItalic: {
      upper: 0x1D468, // A = U+1D468
      lower: 0x1D482, // a = U+1D482
    },
  },
  // Mathematical Bold Script (𝓐𝓑𝓒) - elegant, cursive
  'script': {
    bold: {
      upper: 0x1D4D0, // A = U+1D4D0
      lower: 0x1D4EA, // a = U+1D4EA
      digits: 0x1D7EC, // 0 = U+1D7EC (use sans-serif digits)
    },
    italic: {
      upper: 0x1D4D0, // Script is inherently italic
      lower: 0x1D4EA,
    },
    boldItalic: {
      upper: 0x1D4D0, // Script bold = same as bold
      lower: 0x1D4EA,
    },
  },
};

/**
 * Convert a character to Unicode bold
 */
function toBoldChar(char: string, style: UnicodeStyle = 'sans-serif'): string {
  const code = char.charCodeAt(0);
  const maps = UNICODE_STYLE_MAPS[style];

  // Uppercase A-Z
  if (code >= 65 && code <= 90) {
    return String.fromCodePoint(maps.bold.upper + (code - 65));
  }
  // Lowercase a-z
  if (code >= 97 && code <= 122) {
    return String.fromCodePoint(maps.bold.lower + (code - 97));
  }
  // Digits 0-9
  if (code >= 48 && code <= 57) {
    return String.fromCodePoint(maps.bold.digits + (code - 48));
  }

  return char;
}

/**
 * Convert a character to Unicode italic
 */
function toItalicChar(char: string, style: UnicodeStyle = 'sans-serif'): string {
  const code = char.charCodeAt(0);
  const maps = UNICODE_STYLE_MAPS[style];

  // Uppercase A-Z
  if (code >= 65 && code <= 90) {
    return String.fromCodePoint(maps.italic.upper + (code - 65));
  }
  // Lowercase a-z
  if (code >= 97 && code <= 122) {
    return String.fromCodePoint(maps.italic.lower + (code - 97));
  }

  return char;
}

/**
 * Convert a character to Unicode bold italic
 */
function toBoldItalicChar(char: string, style: UnicodeStyle = 'sans-serif'): string {
  const code = char.charCodeAt(0);
  const maps = UNICODE_STYLE_MAPS[style];

  // Uppercase A-Z
  if (code >= 65 && code <= 90) {
    return String.fromCodePoint(maps.boldItalic.upper + (code - 65));
  }
  // Lowercase a-z
  if (code >= 97 && code <= 122) {
    return String.fromCodePoint(maps.boldItalic.lower + (code - 97));
  }

  return char;
}

/**
 * Convert text to Unicode bold
 * Example: "Hello" → "𝗛𝗲𝗹𝗹𝗼" (sans-serif) or "𝐇𝐞𝐥𝐥𝐨" (serif) or "𝓗𝓮𝓵𝓵𝓸" (script)
 */
export function toBold(text: string, style: UnicodeStyle = 'sans-serif'): string {
  return Array.from(text).map(char => toBoldChar(char, style)).join('');
}

/**
 * Convert text to Unicode italic
 * Example: "Hello" → "𝘏𝘦𝘭𝘭𝘰" (sans-serif) or "𝐻𝑒𝑙𝑙𝑜" (serif)
 */
export function toItalic(text: string, style: UnicodeStyle = 'sans-serif'): string {
  return Array.from(text).map(char => toItalicChar(char, style)).join('');
}

/**
 * Convert text to Unicode bold italic
 * Example: "Hello" → "𝙃𝙚𝙡𝙡𝙤" (sans-serif) or "𝑯𝒆𝒍𝒍𝒐" (serif)
 */
export function toBoldItalic(text: string, style: UnicodeStyle = 'sans-serif'): string {
  return Array.from(text).map(char => toBoldItalicChar(char, style)).join('');
}

/**
 * Convert markdown formatting to Unicode styled text
 * Handles: **bold**, *italic*, ***bold italic***
 * Protects code blocks and inline code from transformation
 */
export function markdownToUnicode(text: string, style: UnicodeStyle = 'sans-serif'): string {
  // Step 1: Protect inline code (`code`)
  const codeBlocks: string[] = [];
  let result = text.replace(/`([^`]+)`/g, (match) => {
    const placeholder = `\u0000CODE${codeBlocks.length}\u0000`; // Use null char as delimiter
    codeBlocks.push(match);
    return placeholder;
  });

  // Step 2: Apply Unicode transformations
  // Bold italic (***text***)
  result = result.replace(/\*\*\*(.+?)\*\*\*/g, (_, content) => toBoldItalic(content, style));

  // Bold (**text**)
  result = result.replace(/\*\*(.+?)\*\*/g, (_, content) => toBold(content, style));

  // Italic (*text*)
  result = result.replace(/\*(.+?)\*/g, (_, content) => toItalic(content, style));

  // Italic (_text_)
  result = result.replace(/_(.+?)_/g, (_, content) => toItalic(content, style));

  // Step 3: Restore code blocks
  codeBlocks.forEach((code, index) => {
    result = result.replace(`\u0000CODE${index}\u0000`, code);
  });

  return result;
}

/**
 * Convert markdown lists to Unicode bullets
 * - item → • item
 * * item → • item
 * 1. item → 1. item (keep numbered)
 */
export function listToBullets(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      // Unordered lists with - or *
      if (/^[\s]*[-*]\s+/.test(line)) {
        return line.replace(/^([\s]*)[-*]\s+/, '$1• ');
      }
      return line;
    })
    .join('\n');
}

/**
 * Full LinkedIn post formatter
 * Converts markdown to visually formatted text for LinkedIn posts
 */
export function formatForLinkedIn(markdown: string, style: UnicodeStyle = 'sans-serif'): string {
  let formatted = markdown;

  // Convert markdown headings to bold Unicode (LinkedIn doesn't support markdown headings)
  // ### Heading → 𝗛𝗲𝗮𝗱𝗶𝗻𝗴
  formatted = formatted.replace(/^#{1,6}\s+(.+)$/gm, (_, content) => toBold(content, style));

  // Convert markdown formatting to Unicode
  formatted = markdownToUnicode(formatted, style);

  // Remove backticks from inline code (LinkedIn doesn't render monospace)
  formatted = formatted.replace(/`([^`]+)`/g, '$1');

  // Convert lists to bullets
  formatted = listToBullets(formatted);

  // Ensure double newlines for paragraph separation
  formatted = formatted.replace(/\n{1}(?!\n)/g, '\n\n');

  // Step 1: Protect hex color codes (#RGB, #RRGGBB) from hashtag extraction
  const hexCodes: string[] = [];
  formatted = formatted.replace(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/g, (match) => {
    const placeholder = `\u0001HEX${hexCodes.length}\u0001`;
    hexCodes.push(match);
    return placeholder;
  });

  // Step 2: Extract and move real hashtags to end
  const hashtagRegex = /#[\w]+/g;
  const hashtags: string[] = [];
  formatted = formatted.replace(hashtagRegex, (match) => {
    hashtags.push(match);
    return '';
  });

  // Step 3: Restore hex color codes
  hexCodes.forEach((hex, index) => {
    formatted = formatted.replace(`\u0001HEX${index}\u0001`, hex);
  });

  if (hashtags.length > 0) {
    formatted = formatted.trim() + '\n\n' + hashtags.join(' ');
  }

  return formatted.trim();
}
