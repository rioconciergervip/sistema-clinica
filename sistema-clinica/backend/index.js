const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

let usuarios = [];
let agendamentos = [];

// Cadastro
app.post('/cadastro', (req, res) => {
  const { nome, email, senha } = req.body;
  usuarios.push({ nome, email, senha });
  res.json({ message: 'Usuário cadastrado com sucesso' });
});

// Login
app.post('/login', (req, res) => {
  const { email, senha } = req.body;
  const user = usuarios.find(u => u.email === email && u.senha === senha);

  if (!user) {
    return res.status(401).json({ message: 'Credenciais inválidas' });
  }

  res.json({ message: 'Login realizado com sucesso' });
});

// Buscar CEP
app.get('/cep/:cep', async (req, res) => {
  const { cep } = req.params;
  const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
  res.json(response.data);
});

// Clima (simples)
app.get('/clima', async (req, res) => {
  res.json({ mensagem: 'Possível chuva no dia da consulta ☔' });
});

// Agendamento
app.post('/agendar', (req, res) => {
  const { nome, data, hora } = req.body;
  agendamentos.push({ nome, data, hora });
  res.json({ message: 'Consulta agendada com sucesso' });
});

// Listar
app.get('/agendamentos', (req, res) => {
  res.json(agendamentos);
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
