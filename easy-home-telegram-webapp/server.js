// server.js
import express from 'express';
import cors from 'cors';
import { getNetIncome } from './lib/sheets.js';

const app = express();
app.use(cors());

const CSV_URL =
  process.env.SHEETS_CSV_URL ||
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTJMucwthLrL_6GLDUUMBJymZEsqZ79nAjQ1eAW7oPU53RYFyh1ocl2Xl0SqUKjBWNaVQ0TlaJqRHRz/pub?gid=746452148&single=true&output=csv';

app.get('/api/net-income', async (req, res) => {
  try {
    const total = await getNetIncome(CSV_URL);
    res.json({ net_income: total });
  } catch (e) {
    console.error('net-income error:', e);
    res.status(500).json({ error: 'Failed to read CSV' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API listening on :${PORT}`));
