import { createServer } from 'node:http'
import app from './app.js'
import env from './config/env.js'
import prisma from './lib/prisma.js'

const server = createServer(app)

server.listen(env.port, () => {
  console.log(`API listening on http://localhost:${env.port}`)
})

async function shutdown() {
  await prisma.$disconnect()
  server.close(() => process.exit(0))
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
