export async function getNetIncome() {
  const url = "https://docs.google.com/spreadsheets/d/e/2PACX-1vTJMucwthLrL_6GLDUUMBJymZEsqZ79nAjQ1eAW7oPU53RYFyh1ocl2Xl0SqUKjBWNaVQ0TlaJqRHRz/pub?gid=746452148&single=true&output=csv";
  if (!url) {
    throw new Error('Missing SHEETS_CSV_URL');
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch CSV: ${response.status} ${response.statusText}`);
  }

  const text = await response.text();
  const lines = text.trim().split(/\r?\n/);
  if (lines.length === 0) return 0;

  const header = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const amountIndex = header.indexOf('amount');
  if (amountIndex === -1) return 0;

  let total = 0;
  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split(',');
    const value = cells[amountIndex];
    if (value != null && value.trim() !== '') {
      const num = Number(value.replace(/[^\d.-]/g, ''));
      if (Number.isFinite(num)) {
        total += num;
      }
    }
  }

  return total;
}

