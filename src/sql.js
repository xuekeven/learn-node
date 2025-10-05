const prisma = require('prisma')

async function main() {
  await prisma.user.create({
    data: {
      name: 'Alice',
      email: 'alice@prisma.io',
    }
  })

  const allUsers = await prisma.user.findMany()
  console.dir(allUsers, { depth: null })
}