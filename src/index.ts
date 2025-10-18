import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'validation-service' });
});

// TODO: QR validation, offline cache, anti-duplicity

const PORT = process.env.PORT || 3013;
app.listen(PORT, () => console.log(`Validation Service en puerto ${PORT}`));
