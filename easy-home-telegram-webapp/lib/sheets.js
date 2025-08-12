// lib/sheets.js

// Парсим CSV с поддержкой кавычек и запятых внутри значений
function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { cell += '"'; i++; continue; }
      if (ch === '"') { inQuotes = false; continue; }
      cell += ch;
    } else {
      if (ch === '"') { inQuotes = true; continue; }
      if (ch === ',') { row.push(cell); cell = ''; continue; }
      if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; continue; }
      if (ch === '\r') continue;
      cell += ch;
    }
  }
  row.push(cell);
  rows.push(row);
  return rows;
}

// Приводим строку к числу: 1 234,56 / 1,234.56 / $1234 → 1234.56
function toNumber(v) {
  if (v == null) return 0;
  let s = String(v).trim();
  if (!s) return 0;
  s = s.replace(/\u00A0/g, '');        // неразрывные пробелы
  s = s.replace(/[ $€£₽]/g, '');       // валюты/пробелы
  if (s.includes(',') && s.includes('.')) s = s.replace(/,/g, '');
  else if (s.includes(',') && !s.includes('.')) s = s.replace(/,/g, '.');
  s = s.replace(/\s/g, '');
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : 0;
}

/** Сумма по колонке `amount` из опубликованного CSV Google Sheets */
export async function getNetIncome(csvUrl) {
  const res = await fetch(csvUrl, { cache: 'no-store' }); // нужен Node 18+
  if (!res.ok) throw new Error(`CSV fetch failed: ${res.status} ${res.statusText}`);
  const text = await res.text();
  const rows = parseCSV(text);
  if (!rows.length) return 0;

  const header = rows[0].map(h => String(h || '').trim().toLowerCase());
  const amountIdx = header.indexOf('amount');
  if (amountIdx === -1) throw new Error('Column "amount" not found');

  let sum = 0;
  for (let r = 1; r < rows.length; r++) {
    const cell = rows[r]?.[amountIdx];
    if (cell == null || String(cell).trim() === '') continue;
    sum += toNumber(cell);
  }
  return sum;
}
