import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

function hashPassword(password) {
  return bcrypt.hash(password, 10)
}

async function main() {
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Rohit Sharma Administrator',
      email: 'admin@example.com',
      address: '12 MG Road, Bengaluru, Karnataka 560001',
      passwordHash: await hashPassword('Admin@123'),
      role: 'ADMIN'
    }
  })

  const ownerOne = await prisma.user.upsert({
    where: { email: 'owner.ananya@example.com' },
    update: {},
    create: {
      name: 'Ananya Deshpande Kulkarni',
      email: 'owner.ananya@example.com',
      address: '48 Koregaon Park, Pune, Maharashtra 411001',
      passwordHash: await hashPassword('Owner@123'),
      role: 'STORE_OWNER'
    }
  })

  const ownerTwo = await prisma.user.upsert({
    where: { email: 'owner.vikram@example.com' },
    update: {},
    create: {
      name: 'Vikram Singh Rathore',
      email: 'owner.vikram@example.com',
      address: '7 Civil Lines, Jaipur, Rajasthan 302006',
      passwordHash: await hashPassword('Owner@123'),
      role: 'STORE_OWNER'
    }
  })

  const userOne = await prisma.user.upsert({
    where: { email: 'priya@example.com' },
    update: {},
    create: {
      name: 'Priya Nair Menon Pillai',
      email: 'priya@example.com',
      address: '22 Marine Drive, Kochi, Kerala 682031',
      passwordHash: await hashPassword('User@1234'),
      role: 'USER'
    }
  })

  const userTwo = await prisma.user.upsert({
    where: { email: 'arjun@example.com' },
    update: {},
    create: {
      name: 'Arjun Mehta Kapoor Rao',
      email: 'arjun@example.com',
      address: '101 Banjara Hills, Hyderabad, Telangana 500034',
      passwordHash: await hashPassword('User@1234'),
      role: 'USER'
    }
  })

  const userThree = await prisma.user.upsert({
    where: { email: 'sneha@example.com' },
    update: {},
    create: {
      name: 'Sneha Iyer Krishnan Nair',
      email: 'sneha@example.com',
      address: '5 Anna Nagar, Chennai, Tamil Nadu 600040',
      passwordHash: await hashPassword('User@1234'),
      role: 'USER'
    }
  })

  const userFour = await prisma.user.upsert({
    where: { email: 'rahul@example.com' },
    update: {},
    create: {
      name: 'Rahul Verma Chaturvedi',
      email: 'rahul@example.com',
      address: '33 Hazratganj, Lucknow, Uttar Pradesh 226001',
      passwordHash: await hashPassword('User@1234'),
      role: 'USER'
    }
  })

  const cafe = await prisma.store.upsert({
    where: { email: 'cafe@example.com' },
    update: { ownerId: ownerOne.id },
    create: {
      name: 'Cafe Mocha Central',
      email: 'cafe@example.com',
      address: '18 Church Street, Bengaluru, Karnataka 560001',
      ownerId: ownerOne.id
    }
  })

  const market = await prisma.store.upsert({
    where: { email: 'market@example.com' },
    update: { ownerId: ownerTwo.id },
    create: {
      name: 'Urban Threads Market',
      email: 'market@example.com',
      address: '9 MI Road, Jaipur, Rajasthan 302001',
      ownerId: ownerTwo.id
    }
  })

  const ratings = [
    { userId: userOne.id, storeId: cafe.id, value: 5 },
    { userId: userTwo.id, storeId: cafe.id, value: 4 },
    { userId: userThree.id, storeId: cafe.id, value: 4 },
    { userId: userOne.id, storeId: market.id, value: 3 },
    { userId: userTwo.id, storeId: market.id, value: 5 },
    { userId: userFour.id, storeId: market.id, value: 4 }
  ]

  for (const rating of ratings) {
    await prisma.rating.upsert({
      where: {
        userId_storeId: {
          userId: rating.userId,
          storeId: rating.storeId
        }
      },
      update: { value: rating.value },
      create: rating
    })
  }

  console.log('Seed data is ready')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
