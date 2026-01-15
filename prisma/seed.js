/**
 * Prisma Seed Script
 * - Prisma v7
 * - Neon PostgreSQL
 * - ExerciseDB API
 */

require('dotenv').config()

const axios = require('axios')
const { PrismaClient } = require('@prisma/client')

// --------------------------------------
// Prisma Client (NO NEON ADAPTER)
// --------------------------------------
const prisma = new PrismaClient()

// --------------------------------------
// Fetch Exercises from ExerciseDB
// --------------------------------------
async function fetchExercises() {
  console.log('Fetching exercises from ExerciseDB...')

  const response = await axios.get(
    'https://exercisedb.p.rapidapi.com/exercises?limit=10',
    {
      headers: {
        'X-RapidAPI-Key': process.env.EXERCISE_DB_API_KEY,
        'X-RapidAPI-Host': 'exercisedb.p.rapidapi.com',
      },
    }
  )

  console.log(`Fetched ${response.data.length} exercises`)
  return response.data
}

// --------------------------------------
// Seed Database
// --------------------------------------
async function main() {
  const exercises = await fetchExercises()
  let inserted = 0

  for (const ex of exercises) {
    await prisma.exercise.upsert({
      where: { id: ex.id },
      update: {},
      create: {
        id: ex.id,
        name: ex.name,
        bodyPart: ex.bodyPart,
        target: ex.target,
        equipment: ex.equipment,
        gifUrl: ex.gifUrl || '',
      },
    })
    inserted++
  }

  console.log(`Inserted ${inserted} exercises into database`)
}

// --------------------------------------
// Execute
// --------------------------------------
main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
