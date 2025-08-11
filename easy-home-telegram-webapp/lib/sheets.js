import { google } from 'googleapis';

function getAuth() {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!clientEmail || !privateKey) {
    throw new Error('Missing GOOGLE_CLIENT_EMAIL or GOOGLE_PRIVATE_KEY');
  }

  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  });
}

export async function getNetIncome() {
  const auth = getAuth();
  const sheets = google.sheets({ version: 'v4', auth });

  const spreadsheetId = '16sWTWjrOak-mrLTzr9NqhxA2zOU1Zrkg6ZwudeXrLw8';

  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheetTitle = meta.data.sheets?.[0]?.properties?.title || 'Sheet1';

  const range = `${sheetTitle}!1:200`;
  const { data } = await sheets.spreadsheets.values.get({ spreadsheetId, range });
  const rows = data.values || [];
  if (rows.length === 0) return 0;

  const header = rows[0].map((h) => String(h).trim());
  const colIndex = header.findIndex((h) => h.toLowerCase() === 'net_income');
  if (colIndex === -1) return 0;

  for (let r = 1; r < rows.length; r++) {
    const cell = rows[r]?.[colIndex];
    if (cell != null && String(cell).trim() !== '') {
      const cleaned = String(cell).replace(/[^\d.-]/g, '');
      const num = Number(cleaned);
      return Number.isFinite(num) ? num : 0;
    }
  }
  return 0;
}

export { getAuth };
