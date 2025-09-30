import express from 'express';
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Servidor funcionando!');
});

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany(); 
    res.json(users);
  } catch (err) {
    res.status(500).send('Erro ao acessar o banco');
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
