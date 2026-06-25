export interface AutoLineBreakOptions {
  fontSize: number;
  maxWidth: number;
  maxLines: number;
  balanceLines?: boolean;
}

export interface ResponsiveFontOptions {
  maxWidth: number;
  maxFontSize: number;
  minFontSize: number;
}

export interface TextLengthCheck {
  path: string;
  value: string;
  maxLength: number;
}

export const clampText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, Math.max(0, maxLength))}...`;
};

export const splitChineseText = (text: string): string[] => {
  const tokens = text.match(/[\u4e00-\u9fff]|[a-zA-Z]+|\d+|[^\s]/g);
  return tokens ?? [];
};

export const estimateTextWidth = (text: string, fontSize: number): number => {
  return splitChineseText(text).reduce((width, token) => {
    if (/^[\u4e00-\u9fff]$/.test(token)) {
      return width + fontSize;
    }
    if (/^[a-zA-Z]+$/.test(token)) {
      return width + token.length * fontSize * 0.56;
    }
    if (/^\d+$/.test(token)) {
      return width + token.length * fontSize * 0.58;
    }
    return width + fontSize * 0.45;
  }, 0);
};

export const autoLineBreak = (text: string, options: AutoLineBreakOptions): string[] => {
  const tokens = splitChineseText(text);

  if (options.balanceLines && options.maxLines === 2 && tokens.length > 1) {
    const balancedLines = getBalancedTwoLines(tokens, options.fontSize, options.maxWidth);

    if (balancedLines) {
      return balancedLines;
    }
  }

  const lines: string[] = [];
  let current = "";

  for (const token of tokens) {
    const next = `${current}${token}`;
    if (current && estimateTextWidth(next, options.fontSize) > options.maxWidth) {
      lines.push(current);
      current = token;
      if (lines.length === options.maxLines) {
        break;
      }
    } else {
      current = next;
    }
  }

  if (current && lines.length < options.maxLines) {
    lines.push(current);
  }

  if (lines.length === options.maxLines && tokens.join("").length > lines.join("").length) {
    const lastIndex = lines.length - 1;
    lines[lastIndex] = clampText(lines[lastIndex], Math.max(1, lines[lastIndex].length - 3));
  }

  return lines;
};

const getBalancedTwoLines = (
  tokens: string[],
  fontSize: number,
  maxWidth: number
): [string, string] | null => {
  let best: { lines: [string, string]; score: number } | null = null;

  for (let index = 1; index < tokens.length; index += 1) {
    const firstLine = tokens.slice(0, index).join("");
    const secondLine = tokens.slice(index).join("");
    const firstWidth = estimateTextWidth(firstLine, fontSize);
    const secondWidth = estimateTextWidth(secondLine, fontSize);

    if (firstWidth > maxWidth || secondWidth > maxWidth) {
      continue;
    }

    const widthScore = Math.abs(firstWidth - secondWidth);
    const lengthScore = Math.abs(firstLine.length - secondLine.length) * fontSize * 0.18;
    const score = widthScore + lengthScore;

    if (!best || score < best.score) {
      best = { lines: [firstLine, secondLine], score };
    }
  }

  return best?.lines ?? null;
};

export const getResponsiveFontSize = (text: string, options: ResponsiveFontOptions): number => {
  for (let size = options.maxFontSize; size >= options.minFontSize; size -= 1) {
    if (estimateTextWidth(text, size) <= options.maxWidth) {
      return size;
    }
  }
  return options.minFontSize;
};

export const warnIfTextTooLong = (checks: TextLengthCheck[]): string[] => {
  return checks
    .filter((check) => check.value.length > check.maxLength)
    .map(
      (check) =>
        `${check.path} is ${check.value.length} characters; recommended maximum is ${check.maxLength}.`
    );
};
