// js/data/csv-parser.js — RFC 4180 CSV parser (~30 LOC)

/**
 * Parse CSV text into array of objects using header row as keys.
 * Handles quoted fields (with internal commas, newlines) and UTF-8.
 * @param {string} text - Raw CSV content
 * @returns {Object[]} Array of row objects keyed by header columns
 */
export function parseCSV(text) {
    const rows = [];
    let current = '';
    let inQuotes = false;
    const lines = [];

    // Split into fields respecting quoted sections
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (inQuotes) {
            if (ch === '"') {
                if (text[i + 1] === '"') {
                    current += '"';
                    i++; // skip escaped quote
                } else {
                    inQuotes = false;
                }
            } else {
                current += ch;
            }
        } else if (ch === '"') {
            inQuotes = true;
        } else if (ch === ',') {
            rows.push(current);
            current = '';
        } else if (ch === '\n' || (ch === '\r' && text[i + 1] === '\n')) {
            if (ch === '\r') i++; // skip \r in \r\n
            rows.push(current);
            current = '';
            lines.push(rows.splice(0));
        } else {
            current += ch;
        }
    }
    // Last field/row
    if (current || rows.length) {
        rows.push(current);
        lines.push(rows.splice(0));
    }

    // Filter out empty trailing lines
    while (lines.length && lines[lines.length - 1].length === 1 && lines[lines.length - 1][0] === '') {
        lines.pop();
    }

    if (lines.length < 2) return [];

    const headers = lines[0];
    return lines.slice(1).map(fields => {
        const obj = {};
        headers.forEach((h, i) => {
            obj[h.trim()] = (fields[i] || '').trim();
        });
        return obj;
    });
}
