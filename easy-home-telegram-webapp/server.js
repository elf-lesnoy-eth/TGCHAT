import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { getNetIncome } from './lib/sheets.js';

const app = express();
app.use(cors());

app.get('/api/net-income', async (req, res) => {
  try {
    const value = await getNetIncome();
    res.json({ net_income: value });
  } catch (e) {
    console.error('Failed to fetch net_income', e.message);
    res.status(500).json({ error: 'Failed to fetch net_income' });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`API listening on :${port}`));
