// // api/exercises.js
// import { PrismaClient } from "@prisma/client"

// const prisma = new PrismaClient()

// export default async function handler(req, res) {
//   try {
//     const exercises = await prisma.exercise.findMany({
//       take: 10,
//     })

//     res.status(200).json(exercises)
//   } catch (error) {
//     res.status(500).json({ error: error.message })
//   }
// }
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export default async function handler(req, res) {
  try {
    const data = await prisma.exercise.findMany()
    res.status(200).json(data)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
