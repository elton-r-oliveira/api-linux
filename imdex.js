const express = require('express')
const mysql = require('mysql2')
const app = express()

const db = mysql.createConnection({
  host: '35.232.48.145',
  user: 'eltin',
  password: 'senha123',
  database: 'teste_api'
})

db.connect((err) => {
  if (err) {
    console.error('Erro ao conectar no banco:', err)
    return
  }
  console.log('Conectado ao MySQL!')
})

app.get('/', (req, res) => {
  res.json({ mensagem: 'API funcionando!' })
})

app.get('/usuarios', (req, res) => {
  db.query('SELECT * FROM usuarios', (err, results) => {
    if (err) return res.status(500).json({ erro: err.message })
    res.json(results)
  })
})

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000')
})