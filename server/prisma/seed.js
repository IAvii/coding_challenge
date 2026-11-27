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

  const extraOwners = [
    {
      name: 'Meera Joshi Bhattacharya',
      email: 'owner.meera@example.com',
      address: '14 Park Street, Kolkata, West Bengal 700016'
    },
    {
      name: 'Karan Malhotra Sethi',
      email: 'owner.karan@example.com',
      address: '27 Residency Road, Bengaluru, Karnataka 560025'
    },
    {
      name: 'Divya Reddy Chandrasekhar',
      email: 'owner.divya@example.com',
      address: '8 Banjara Hills, Hyderabad, Telangana 500034'
    },
    {
      name: 'Aditya Kulkarni Deshmukh',
      email: 'owner.aditya@example.com',
      address: '31 FC Road, Pune, Maharashtra 411004'
    },
    {
      name: 'Nisha Agarwal Bansal',
      email: 'owner.nisha@example.com',
      address: '5 Connaught Place, New Delhi, Delhi 110001'
    },
    {
      name: 'Siddharth Menon Pillai',
      email: 'owner.siddharth@example.com',
      address: '19 Marine Drive, Kochi, Kerala 682031'
    },
    {
      name: 'Pooja Sharma Trivedi',
      email: 'owner.pooja@example.com',
      address: '42 MG Road, Indore, Madhya Pradesh 452001'
    },
    {
      name: 'Rohan Patil Jadhavkar',
      email: 'owner.rohan@example.com',
      address: '11 Civil Lines, Nagpur, Maharashtra 440001'
    },
    {
      name: 'Ishita Chatterjee Bose',
      email: 'owner.ishita@example.com',
      address: '23 Salt Lake, Kolkata, West Bengal 700091'
    },
    {
      name: 'Manish Gupta Agarwal',
      email: 'owner.manish@example.com',
      address: '6 Gomti Nagar, Lucknow, Uttar Pradesh 226010'
    },
    {
      name: 'Tanvi Desai Mehtani',
      email: 'owner.tanvi@example.com',
      address: '37 Anna Nagar, Chennai, Tamil Nadu 600040'
    },
    {
      name: 'Aakash Nair Varmani',
      email: 'owner.aakash@example.com',
      address: '9 C-Scheme, Jaipur, Rajasthan 302001'
    }
  ]

  const extraUsers = [
    {
      name: 'Aarav Sharma Vermani',
      email: 'aarav@example.com',
      address: '16 Koramangala, Bengaluru, Karnataka 560034'
    },
    {
      name: 'Diya Ramesh Patel Shah',
      email: 'diya@example.com',
      address: '3 Vastrapur, Ahmedabad, Gujarat 380015'
    },
    {
      name: 'Kabir Singh Chauhan',
      email: 'kabir@example.com',
      address: '28 Sector 18, Noida, Uttar Pradesh 201301'
    },
    {
      name: 'Anika Rao Deshmukhkar',
      email: 'anika@example.com',
      address: '7 Aundh, Pune, Maharashtra 411007'
    },
    {
      name: 'Vivaan Mehta Kapoor',
      email: 'vivaan@example.com',
      address: '12 HSR Layout, Bengaluru, Karnataka 560102'
    },
    {
      name: 'Saanvi Iyer Krishnan',
      email: 'saanvi@example.com',
      address: '21 Adyar, Chennai, Tamil Nadu 600020'
    },
    {
      name: 'Reyansh Gupta Bansal',
      email: 'reyansh@example.com',
      address: '4 Salt Lake, Kolkata, West Bengal 700064'
    },
    {
      name: 'Myra Joshi Kulkarni',
      email: 'myra@example.com',
      address: '33 Jubilee Hills, Hyderabad, Telangana 500033'
    },
    {
      name: 'Advait Nair Menonkar',
      email: 'advait@example.com',
      address: '18 Panampilly Nagar, Kochi, Kerala 682036'
    },
    {
      name: 'Kiara Reddy Naidugari',
      email: 'kiara@example.com',
      address: '2 Viman Nagar, Pune, Maharashtra 411014'
    },
    {
      name: 'Arnav Bhatia Malhotra',
      email: 'arnav@example.com',
      address: '25 Malviya Nagar, Jaipur, Rajasthan 302017'
    },
    {
      name: 'Ira Chawla Malhotra',
      email: 'ira@example.com',
      address: '10 Indiranagar, Bengaluru, Karnataka 560038'
    },
    {
      name: 'Neel Joshi Trivedi',
      email: 'neel@example.com',
      address: '39 Banjara Hills, Hyderabad, Telangana 500034'
    },
    {
      name: 'Riya Kapoor Malhotra',
      email: 'riya@example.com',
      address: '8 Alwarpet, Chennai, Tamil Nadu 600018'
    },
    {
      name: 'Dev Rakesh Patel Shah',
      email: 'dev@example.com',
      address: '15 Koregaon Park, Pune, Maharashtra 411001'
    },
    {
      name: 'Tara Nair Menonkar',
      email: 'tara@example.com',
      address: '5 Powai, Mumbai, Maharashtra 400076'
    },
    {
      name: 'Om Verma Chaturvedi',
      email: 'om@example.com',
      address: '20 Satellite, Ahmedabad, Gujarat 380015'
    },
    {
      name: 'Zoya Khan Ahmedabadi',
      email: 'zoya@example.com',
      address: '11 Rajouri Garden, New Delhi, Delhi 110027'
    },
    {
      name: 'Yash Deshpande Kulkarni',
      email: 'yash@example.com',
      address: '29 Kothrud, Pune, Maharashtra 411038'
    },
    {
      name: 'Naina Reddy Chandrasekhar',
      email: 'naina@example.com',
      address: '13 Gachibowli, Hyderabad, Telangana 500032'
    }
  ]

  const ownerPasswordHash = await hashPassword('Owner@123')
  const userPasswordHash = await hashPassword('User@1234')
  const extraOwnerRecords = []
  const extraUserRecords = []

  for (const owner of extraOwners) {
    const record = await prisma.user.upsert({
      where: { email: owner.email },
      update: {},
      create: {
        ...owner,
        passwordHash: ownerPasswordHash,
        role: 'STORE_OWNER'
      }
    })

    extraOwnerRecords.push(record)
  }

  for (const user of extraUsers) {
    const record = await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        ...user,
        passwordHash: userPasswordHash,
        role: 'USER'
      }
    })

    extraUserRecords.push(record)
  }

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

  const extraStores = [
    {
      name: 'Book Nook Corner',
      email: 'store.booknook@example.com',
      address: '22 Church Street, Bengaluru, Karnataka 560001'
    },
    {
      name: 'Green Leaf Grocers',
      email: 'store.greenleaf@example.com',
      address: '15 MG Road, Pune, Maharashtra 411001'
    },
    {
      name: 'Pixel Point Electronics',
      email: 'store.pixelpoint@example.com',
      address: '8 Nehru Place, New Delhi, Delhi 110019'
    },
    {
      name: 'The Daily Bakehouse',
      email: 'store.dailybake@example.com',
      address: '31 Park Street, Kolkata, West Bengal 700016'
    },
    {
      name: 'Style Street Boutique',
      email: 'store.stylestreet@example.com',
      address: '12 Commercial Street, Bengaluru, Karnataka 560001'
    },
    {
      name: 'FitZone Sports',
      email: 'store.fitzone@example.com',
      address: '44 Banjara Hills, Hyderabad, Telangana 500034'
    },
    {
      name: 'Petals Florist',
      email: 'store.petals@example.com',
      address: '6 Anna Nagar, Chennai, Tamil Nadu 600040'
    },
    {
      name: 'Tech Trails Computers',
      email: 'store.techtrails@example.com',
      address: '19 FC Road, Pune, Maharashtra 411004'
    },
    {
      name: 'Comfort Home Furnishings',
      email: 'store.comforthome@example.com',
      address: '27 MG Road, Kochi, Kerala 682016'
    },
    {
      name: 'Spice Route Restaurant',
      email: 'store.spiceroute@example.com',
      address: '3 Hazratganj, Lucknow, Uttar Pradesh 226001'
    },
    {
      name: 'Little Stars Toys',
      email: 'store.littlestars@example.com',
      address: '10 C-Scheme, Jaipur, Rajasthan 302001'
    },
    {
      name: 'Blue Bottle Cafe',
      email: 'store.bluebottle@example.com',
      address: '14 Indiranagar, Bengaluru, Karnataka 560038'
    }
  ]

  const extraStoreRecords = []

  for (const [index, store] of extraStores.entries()) {
    const record = await prisma.store.upsert({
      where: { email: store.email },
      update: { ownerId: extraOwnerRecords[index].id },
      create: {
        ...store,
        ownerId: extraOwnerRecords[index].id
      }
    })

    extraStoreRecords.push(record)
  }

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

  const allUsers = [userOne, userTwo, userThree, userFour, ...extraUserRecords]
  const allStores = [cafe, market, ...extraStoreRecords]
  const extraRatings = []

  for (const [userIndex, user] of allUsers.entries()) {
    for (const [storeIndex, store] of allStores.entries()) {
      extraRatings.push({
        userId: user.id,
        storeId: store.id,
        value: ((userIndex + storeIndex) % 5) + 1
      })
    }
  }

  await prisma.rating.createMany({
    data: extraRatings,
    skipDuplicates: true
  })

  console.log('Seed data is ready')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error)
    await prisma.$disconnect()
    process.exit(1)
  })
