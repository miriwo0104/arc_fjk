export function convertToISO8601(dateString: string): string {
  const date = new Date(dateString);
  return date.toISOString();
}

export function isNumberBoolean(value: unknown): boolean {
  return value === 1 || value === 0;
}

export function convertStringBooleanToNumber(str: string): number | string {
  return str === 'true' || str === 'TRUE'
    ? 1
    : str === 'false' || str === 'FALSE'
    ? 0
    : str;
}

export function splitCsvText(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let inQuotes = false;
  let currentField = '';

  for (const char of text) {
    switch (char) {
      case '"':
        inQuotes = !inQuotes;
        currentField += char;
        break;
      case ',':
        if (inQuotes) {
          currentField += char;
        } else {
          currentRow.push(currentField);
          currentField = '';
        }
        break;
      case '\r': // CR（キャリッジリターン）を無視
        break;
      case '\n':
        if (inQuotes) {
          currentField += char; // 引用符内の改行はフィールドの一部として扱う
        } else {
          currentRow.push(currentField);
          rows.push(currentRow);
          currentField = '';
          currentRow = [];
        }
        break;
      default:
        currentField += char;
    }
  }

  // 最後のフィールドと行を追加
  if (currentField) {
    currentRow.push(currentField);
  }
  if (currentRow.length > 0) {
    rows.push(currentRow);
  }

  return rows;
}
