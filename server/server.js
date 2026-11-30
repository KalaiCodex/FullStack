import express from 'express';
import cors from 'cors';

const PORT =7000;
const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/api', (req, res) => {
  res.json({ message: {
    Admin:"Kalai"
  } });
} )

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}   )