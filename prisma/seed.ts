import 'dotenv/config'
import { PrismaClient, FuelType, Transmission, BodyType, CarStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'
import pg from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const { Pool } = pg

// Use direct PostgreSQL connection, not Prisma Accelerate
const connectionString = process.env.DATABASE_URL?.startsWith('prisma+') 
  ? 'postgresql://postgres:Joker0328@localhost:5432/car'
  : (process.env.DATABASE_URL || 'postgresql://postgres:Joker0328@localhost:5432/car')

const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Starting database seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@carmongolia.com' },
    update: {},
    create: {
      email: 'admin@carmongolia.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin user created:', admin.email)
  console.log('   Default password: admin123')

  // Clear existing cars for fresh seed
  await prisma.carImage.deleteMany({})
  await prisma.car.deleteMany({})

  // Dummy car data
  const dummyCars = [
    {
      title: '2022 Toyota Land Cruiser Prado',
      titleMn: '2022 Тойота Лэнд Крузер Прадо',
      description: 'Excellent condition, fully serviced, one owner. Perfect for Mongolian terrain with 4WD capability.',
      descriptionMn: 'Сайн байдалтай, бүрэн засварласан, нэг эзэн. Монгол нутагт тохиромжтой 4WD чадвартай.',
      make: 'Toyota',
      model: 'Land Cruiser Prado',
      year: 2022,
      mileage: 25000,
      price: 85000000,
      currency: 'MNT',
      fuelType: FuelType.DIESEL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'White',
      engineSize: '2.8L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      ],
    },
    {
      title: '2021 Mercedes-Benz G-Class',
      titleMn: '2021 Мерседес-Бенц G-Class',
      description: 'Luxury SUV with premium features. Leather interior, navigation system, and advanced safety features.',
      descriptionMn: 'Тансаг SUV, премиум онцлог шинж чанаруудтай. Арьс дотоод засал, навигацийн систем, дэвшилтэт аюулгүй байдлын онцлогууд.',
      make: 'Mercedes-Benz',
      model: 'G-Class',
      year: 2021,
      mileage: 18000,
      price: 120000000,
      currency: 'MNT',
      fuelType: FuelType.PETROL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Black',
      engineSize: '4.0L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
      ],
    },
    {
      title: '2023 Honda CR-V',
      titleMn: '2023 Хонда CR-V',
      description: 'Brand new, zero mileage. Perfect family SUV with excellent fuel economy and modern technology.',
      descriptionMn: 'Шинэ, тэг километр. Гэр бүлийн SUV, сайн түлшний хэмнэлт, орчин үеийн технологитой.',
      make: 'Honda',
      model: 'CR-V',
      year: 2023,
      mileage: 0,
      price: 45000000,
      currency: 'MNT',
      fuelType: FuelType.HYBRID,
      transmission: Transmission.CVT,
      bodyType: BodyType.SUV,
      color: 'Silver',
      engineSize: '2.0L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      ],
    },
    {
      title: '2020 BMW X5',
      titleMn: '2020 БМВ X5',
      description: 'Premium luxury SUV with panoramic sunroof, premium sound system, and all-wheel drive.',
      descriptionMn: 'Тансаг SUV, панорамын нарны тааз, премиум дууны систем, бүх дугуй хөтлөгчтэй.',
      make: 'BMW',
      model: 'X5',
      year: 2020,
      mileage: 45000,
      price: 95000000,
      currency: 'MNT',
      fuelType: FuelType.PETROL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Blue',
      engineSize: '3.0L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
      ],
    },
    {
      title: '2022 Ford F-150',
      titleMn: '2022 Форд F-150',
      description: 'Powerful pickup truck perfect for work and off-road adventures. High towing capacity.',
      descriptionMn: 'Хүчирхэг ачааны машин, ажил болон бартаат замын адал явдалд тохиромжтой. Өндөр чирэх чадвартай.',
      make: 'Ford',
      model: 'F-150',
      year: 2022,
      mileage: 30000,
      price: 55000000,
      currency: 'MNT',
      fuelType: FuelType.PETROL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.PICKUP,
      color: 'Red',
      engineSize: '3.5L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      ],
    },
    {
      title: '2021 Lexus RX 350',
      titleMn: '2021 Лексус RX 350',
      description: 'Luxury crossover with smooth ride and premium interior. Excellent reliability and comfort.',
      descriptionMn: 'Тансаг кроссовер, зөөлөн унах, премиум дотоод засал. Сайн найдвартай байдал, тав тухтай байдал.',
      make: 'Lexus',
      model: 'RX 350',
      year: 2021,
      mileage: 22000,
      price: 75000000,
      currency: 'MNT',
      fuelType: FuelType.PETROL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Gray',
      engineSize: '3.5L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
      ],
    },
    {
      title: '2023 Tesla Model Y',
      titleMn: '2023 Тесла Модел Y',
      description: 'Electric SUV with autopilot, long range battery, and cutting-edge technology. Zero emissions.',
      descriptionMn: 'Цахилгаан SUV, автопилот, урт зайн батерей, дэвшилтэт технологитой. Тэг ялгаруулалт.',
      make: 'Tesla',
      model: 'Model Y',
      year: 2023,
      mileage: 5000,
      price: 110000000,
      currency: 'MNT',
      fuelType: FuelType.ELECTRIC,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'White',
      engineSize: 'Electric',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
      ],
    },
    {
      title: '2020 Nissan Patrol',
      titleMn: '2020 Ниссан Патруль',
      description: 'Rugged off-road SUV with excellent 4WD system. Perfect for Mongolian countryside adventures.',
      descriptionMn: 'Бартаат замын SUV, сайн 4WD системтэй. Монгол хөдөөгийн адал явдалд тохиромжтой.',
      make: 'Nissan',
      model: 'Patrol',
      year: 2020,
      mileage: 60000,
      price: 65000000,
      currency: 'MNT',
      fuelType: FuelType.DIESEL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Black',
      engineSize: '4.0L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      ],
    },
    {
      title: '2022 Audi Q7',
      titleMn: '2022 Ауди Q7',
      description: 'Premium 7-seater SUV with Quattro all-wheel drive. Spacious interior and advanced tech.',
      descriptionMn: 'Тансаг 7 хүний суудалтай SUV, Quattro бүх дугуй хөтлөгчтэй. Өргөн дотоод засал, дэвшилтэт технологи.',
      make: 'Audi',
      model: 'Q7',
      year: 2022,
      mileage: 15000,
      price: 100000000,
      currency: 'MNT',
      fuelType: FuelType.DIESEL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Silver',
      engineSize: '3.0L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
      ],
    },
    {
      title: '2021 Hyundai Tucson',
      titleMn: '2021 Хюндай Туксон',
      description: 'Modern compact SUV with great value. Fuel efficient and packed with features.',
      descriptionMn: 'Орчин үеийн компакт SUV, сайн үнэ цэнэтэй. Түлшний хэмнэлттэй, олон онцлог шинж чанартай.',
      make: 'Hyundai',
      model: 'Tucson',
      year: 2021,
      mileage: 35000,
      price: 35000000,
      currency: 'MNT',
      fuelType: FuelType.PETROL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Blue',
      engineSize: '2.0L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      ],
    },
    {
      title: '2023 Mazda CX-5',
      titleMn: '2023 Мазда CX-5',
      description: 'Sporty and stylish SUV with SkyActiv technology. Great handling and fuel economy.',
      descriptionMn: 'Спортын болон загварын SUV, SkyActiv технологитой. Сайн удирдлага, түлшний хэмнэлт.',
      make: 'Mazda',
      model: 'CX-5',
      year: 2023,
      mileage: 8000,
      price: 40000000,
      currency: 'MNT',
      fuelType: FuelType.PETROL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Red',
      engineSize: '2.5L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
      ],
    },
    {
      title: '2020 Range Rover Sport',
      titleMn: '2020 Рэндж Ровер Спорт',
      description: 'Ultra-luxury SUV with premium features. Air suspension, premium leather, and advanced off-road capabilities.',
      descriptionMn: 'Хэт тансаг SUV, премиум онцлог шинж чанаруудтай. Агаарын түдгэлзүүлэлт, премиум арьс, дэвшилтэт бартаат замын чадвар.',
      make: 'Range Rover',
      model: 'Sport',
      year: 2020,
      mileage: 40000,
      price: 130000000,
      currency: 'MNT',
      fuelType: FuelType.DIESEL,
      transmission: Transmission.AUTOMATIC,
      bodyType: BodyType.SUV,
      color: 'Black',
      engineSize: '3.0L',
      location: 'Ulaanbaatar',
      status: CarStatus.ACTIVE,
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
      ],
    },
  ]

  // Create cars with images
  for (const carData of dummyCars) {
    const { images, ...carInfo } = carData
    const car = await prisma.car.create({
      data: {
        ...carInfo,
        userId: admin.id,
        images: {
          create: images.map((url, index) => ({
            url,
            isPrimary: index === 0,
            order: index,
          })),
        },
      },
    })
    console.log(`✅ Created car: ${car.title}`)
  }

  console.log(`\n🎉 Successfully seeded ${dummyCars.length} cars!`)
  console.log('✨ Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

