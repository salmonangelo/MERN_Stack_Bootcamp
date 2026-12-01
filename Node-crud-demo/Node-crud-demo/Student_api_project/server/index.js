import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Student from './models/Student.js'

const app = express()
const port = Number(process.env.PORT) || 3000
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/student_api_db'
const currentDirectory = path.dirname(fileURLToPath(import.meta.url))
const clientBuildDirectory = path.resolve(currentDirectory, '../dist')

app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  })
})

app.get('/api/students', async (_request, response, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 }).limit(50).lean()
    response.json(students)
  } catch (error) {
    next(error)
  }
})

app.post('/api/students', async (request, response, next) => {
  const { name, course, year, profile_image, image_public_id } = request.body ?? {}
  const studentData = {
    name: typeof name === 'string' ? name.trim() : '',
    course: typeof course === 'string' ? course.trim() : '',
    year: typeof year === 'string' ? year.trim() : '',
  }

  if (!studentData.name || !studentData.course || !studentData.year) {
    return response.status(400).json({ error: 'Enter a name, course, and year.' })
  }

  try {
    const optionalImages = {
      ...(typeof profile_image === 'string' ? { profile_image } : {}),
      ...(typeof image_public_id === 'string' ? { image_public_id } : {}),
    }
    const student = await Student.create({ ...studentData, ...optionalImages })
    return response.status(201).json(student)
  } catch (error) {
    return next(error)
  }
})

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'API route not found.' })
})

app.use(express.static(clientBuildDirectory))

app.get(/.*/, (_request, response, next) => {
  response.sendFile(path.join(clientBuildDirectory, 'index.html'), (error) => {
    if (error) next()
  })
})

app.use((error, _request, response, _next) => {
  if (error instanceof mongoose.Error.ValidationError) {
    return response.status(400).json({ error: 'Check the student details and try again.' })
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return response.status(400).json({ error: 'The submitted form data is not valid JSON.' })
  }

  console.error(error)
  return response.status(500).json({ error: 'The server could not complete the request.' })
})

try {
  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
  app.listen(port, () => {
    console.log(`Student records server listening at http://localhost:${port}`)
  })
} catch (error) {
  console.error('Could not connect to MongoDB. Check MONGODB_URI and database availability.')
  console.error(error.message)
  process.exitCode = 1
}
