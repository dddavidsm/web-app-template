import 'express-async-errors'
import express, { ErrorRequestHandler } from 'express'
import db from './engine/database'
import clientes from './routes/clientes'
import vendedores from './routes/vendedores'
import facturas from './routes/facturas'

const app = express()
db.start()
const port = process.env.PORT || 3000
const accessControlAllowOrigin = process.env.ALLOW_ORIGIN || '*'

app.use(express.json())
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', accessControlAllowOrigin)
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  next()
})

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (err) {
    console.log(err)
    res.status(err.statusCode || 500).json(err.message)
  }
  next()
}

app.use(errorHandler)
app.use('/api', clientes)
app.use('/api', vendedores)
app.use('/api', facturas)
app.use('/', (_req, res) => res.json('Welcome to api'))

app.listen(port, () => {
  console.log(`Listening backend in http://localhost:${port}`)
})