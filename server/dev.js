import 'dotenv/config';
import app from '../api/index.js';

const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT, () => {
  console.log(`Shree Rajasthan Caterers API listening on http://localhost:${PORT}`);
});
