import express from 'express'

const router = express.Router()

// Rota principal da Festa X
router.get('/', (req, res) => {
  res.send('Bem-vindo à FestaX!')
})

// Outra rota da Festa X
router.get('/', (req, res) => {
  res.send('')
})

export default router