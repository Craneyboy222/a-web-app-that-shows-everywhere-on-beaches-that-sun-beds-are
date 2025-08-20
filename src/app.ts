import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';

const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(helmet());

app.get('/api/status', (req, res) => {
  res.status(200).send('API is running');
});

export default app;
