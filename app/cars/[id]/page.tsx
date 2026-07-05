import { prisma } from '@/lib/prisma'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { formatCurrency } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { 
  Gauge, 
  Fuel, 
  Settings, 
  MapPin, 
  Calendar, 
  Phone, 
  Mail, 
  Heart, 
  Bell, 
  User,
  CheckCircle2,
  User as UserIcon,
  Wrench,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  RotateCcw
} from 'lucide-react'
import Link from 'next/link'
import { LoanCalculator } from '@/components/loan-calculator'
import { CarImageGallery } from '@/components/car-image-gallery'

// Calculate estimated monthly payment
function calculateMonthlyPayment(price: number, downPayment: number = 20000, termMonths: number = 60, apr: number = 6.2): number {
  const principal = price - downPayment
  const monthlyRate = apr / 100 / 12
  if (monthlyRate === 0) return principal / termMonths
  return principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / (Math.pow(1 + monthlyRate, termMonths) - 1)
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const car = await prisma.car.findUnique({
    where: { id },
    include: {
      images: {
        orderBy: [{ isPrimary: 'desc' }, { order: 'asc' }],
      },
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      brand: true,
      carModel: {
        include: {
          brand: true,
        },
      },
    },
  })

  if (!car || car.status !== 'ACTIVE') {
    notFound()
  }

  const primaryImage = car.images.find((img) => img.isPrimary) || car.images[0]
  const otherImages = car.images.filter((img) => img.id !== primaryImage?.id)
  const totalImages = car.images.length

  // Calculate market data (mock data for now)
  const originalPrice = car.price * 1.033 // ~3.3% higher
  const monthlyPayment = calculateMonthlyPayment(car.price)
  const marketPriceDiff = -2400 // Mock: $2,400 below avg
  const demandScore = 8.4 // Mock: High demand

  // Get similar cars (competitors)
  const similarCars = await prisma.car.findMany({
    where: {
      status: 'ACTIVE',
      id: { not: car.id },
      OR: [
        { make: car.make },
        { brandId: car.brandId },
        { modelId: car.modelId },
        { bodyType: car.bodyType },
      ],
    },
    include: {
      images: {
        orderBy: [{ isPrimary: 'desc' }, { order: 'asc' }],
        take: 1,
      },
      brand: true,
    },
    take: 3,
    orderBy: { createdAt: 'desc' },
  })

  // Mock vehicle history data
  const vehicleHistory = {
    accidents: 0,
    owners: 1,
    serviceRecords: 12,
    titleStatus: 'Clean',
    ownershipType: 'Privately owned in Texas',
  }

  // Mock features
  const features = {
    performance: [
      'Adaptive M Suspension',
      'Lane Departure Warning',
      'Carbon Ceramic Brakes',
      'Dynamic Stability Control',
    ],
    interior: [
      'Harman Kardon Surround Sound',
      'Apple CarPlay & Android Auto',
      'Heated & Ventilated Seats',
      'Wireless Charging Pad',
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">Бараа</Link>
          <span className="mx-2">/</span>
          <Link href="/cars" className="hover:text-blue-600">Седан</Link>
          <span className="mx-2">/</span>
          <Link href={`/cars?make=${car.make}`} className="hover:text-blue-600">{car.make}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{car.make} {car.model}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title and Price */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">{car.year} {car.make} {car.model}</h1>
                  <div className="flex items-center gap-3 mb-4">
                    {car.featured && (
                      <Badge className="bg-blue-600 text-white px-3 py-1">БАТАЛГААЖСАН ХУУЧИН</Badge>
                    )}
                    {car.location && (
                      <Badge variant="outline" className="px-3 py-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {car.location}
                      </Badge>
                    )}
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
                      Сайн үнэ
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  {originalPrice > car.price && (
                    <p className="text-lg text-gray-500 line-through mb-1">
                      {formatCurrency(originalPrice, car.currency)}
                    </p>
                  )}
                  <p className="text-4xl font-semibold text-blue-600 mb-2">
                    {formatCurrency(car.price, car.currency)}
                  </p>
                  <p className="text-sm text-gray-600">
                    Тооц. {formatCurrency(monthlyPayment, car.currency)}/сар
                  </p>
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            <CarImageGallery images={car.images} carTitle={car.title} />

            {/* Key Specifications */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6">Гол техникийн үзүүлэлтүүд</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-sm text-gray-600 mb-1">ЯВСАН</div>
                  <p className="font-semibold text-lg">{car.mileage.toLocaleString()} км</p>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">ХӨТЛӨГЧ</div>
                  <p className="font-semibold text-lg">{car.transmission === 'AUTOMATIC' ? '8-Алхам Авто' : car.transmission}</p>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">ТҮЛШНИЙ ХЭМЖЭЭ</div>
                  <p className="font-semibold text-lg">15/21 MPG</p>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">ХӨДӨЛГҮҮР</div>
                  <p className="font-semibold text-lg">{car.engineSize || '4.4L V8 Turbo'}</p>
                </div>
              </div>
            </div>

            {/* Vehicle History Report */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Тээврийн хэрэгслийн түүхэн тайлан</h2>
                <Link href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                  Бүтэн тайланг харах
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group">
                  <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Осол гэмтэл мэдэгдээгүй</p>
                    <p className="text-sm text-gray-600">Цэвэр эрх болон түүхэн бүртгэл.</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
                <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group">
                  <UserIcon className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{vehicleHistory.owners} Өмнөх эзэмшигч{vehicleHistory.owners !== 1 ? '' : ''}</p>
                    <p className="text-sm text-gray-600">{vehicleHistory.ownershipType}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
                <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group">
                  <Wrench className="h-6 w-6 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{vehicleHistory.serviceRecords} Үйлчилгээний бүртгэл</p>
                    <p className="text-sm text-gray-600">Бүх засвар үйлчилгээ зөвшөөрөгдсөн төвүүдэд хийгдсэн.</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
              </div>
            </div>

            {/* Features & Options */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold mb-6">Онцлог шинж чанарууд болон сонголтууд</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">ГҮЙЦЭТГЭЛ БОЛОН АЮУЛГҮЙ БАЙДАЛ</h3>
                  <ul className="space-y-3">
                    {features.performance.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">ДОТОР БОЛОН ТЕХНОЛОГИ</h3>
                  <ul className="space-y-3">
                    {features.interior.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Location */}
            {car.location && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-bold mb-4">Байршил</h2>
                <div className="relative h-64 rounded-lg bg-gray-200 mb-4 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                      <p className="text-gray-600">Газрын зураг</p>
                      <p className="text-sm text-gray-500 mt-1">AutoElite {car.location}</p>
                      <p className="text-sm text-blue-600 mt-1">2.4 км зайд</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-gray-900">1200 Luxury Way, {car.location}, TX 78701</p>
                  <p className="text-sm text-gray-600">19:00 цаг хүртэл нээлттэй</p>
                  <Link href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1 inline-flex">
                    Зам авах
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {/* Similar Vehicles */}
            {similarCars.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Ижил төстэй тээврийн хэрэгслүүд</h2>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="h-8 w-8">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {similarCars.map((similarCar) => {
                    const image = similarCar.images[0]
                    return (
                      <Link
                        key={similarCar.id}
                        href={`/cars/${similarCar.id}`}
                        className="group flex-shrink-0 w-80"
                      >
                        <div className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                          <div className="relative aspect-video overflow-hidden bg-gray-200">
                            {image ? (
                              <Image
                                src={image.url}
                                alt={similarCar.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform"
                                sizes="320px"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center">
                                <span className="text-gray-400">No Image</span>
                              </div>
                            )}
                            <Badge className="absolute top-2 right-2 bg-orange-500 text-white">ӨРСӨЛДӨГЧ</Badge>
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1 group-hover:text-blue-600">
                              {similarCar.year} {similarCar.make} {similarCar.model}
                            </h3>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                              <span>{similarCar.mileage.toLocaleString()} км</span>
                              <span>•</span>
                              <span>{similarCar.transmission}</span>
                            </div>
                            <p className="text-lg font-semibold text-blue-600 mb-3">
                              {formatCurrency(similarCar.price, similarCar.currency)}
                            </p>
                            <Button variant="outline" className="w-full">
                              Харьцуулах
                            </Button>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-24">
              {/* Interest Section */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold mb-4">ЭНЭ МАШИНД СОНИРХОЖ БАЙНА</h3>
                <div className="space-y-3">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Мессеж илгээх
                  </Button>
                  <Button variant="outline" className="w-full bg-gray-900 hover:bg-gray-800 text-white border-gray-900">
                    Туршилт жолоодох
                  </Button>
                </div>
              </div>

              {/* Loan Calculator */}
              <LoanCalculator 
                price={car.price} 
                currency={car.currency}
                defaultDownPayment={20000}
                defaultTerm={60}
                defaultApr={6.2}
              />

              {/* Sales Specialist */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                    <UserIcon className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900">{car.user?.name || 'Marcus Chen'}</p>
                      <Phone className="h-4 w-4 text-gray-600" />
                    </div>
                    <p className="text-sm text-gray-600">ЛЮКС БОРЛУУЛАЛТЫН МЭРГЭЖИЛТЭН</p>
                  </div>
                </div>
              </div>

              {/* Market Analysis */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-bold mb-4">Зах зээлийн шинжилгээ</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Үнэ vs Зах зээл</span>
                      <span className={`text-sm font-semibold ${marketPriceDiff < 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {marketPriceDiff < 0 ? '' : '+'}{formatCurrency(Math.abs(marketPriceDiff), car.currency)} {marketPriceDiff < 0 ? 'дундажаас доош' : 'дундажаас дээш'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Эрэлтийн оноо</span>
                      <span className="text-sm font-semibold text-green-600">Өндөр ({demandScore}/10)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(demandScore / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white mt-16">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-500">
                  <span className="text-xl font-bold">A</span>
                </div>
                <span className="text-2xl font-bold">AUTOELITE</span>
              </div>
              <p className="text-white/80 text-sm">
                Люкс автомашины сонирхогчдын тэргүүлэгч зорилго. Итгэлтэйгээр худалдаж авах, борлуулах, шинжилгээ хийх.
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Зах зээл</h3>
              <ul className="space-y-2 text-white/70 text-sm">
                <li><Link href="/cars" className="hover:text-white transition-colors">Онцлох бараа</Link></li>
                <li><Link href="/cars?new=true" className="hover:text-white transition-colors">Шинэ ирлэгүүд</Link></li>
                <li><Link href="/sell" className="hover:text-white transition-colors">Машинаа борлуулах</Link></li>
                <li><Link href="/cars?certified=true" className="hover:text-white transition-colors">Баталгаажсан хуучин</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Дэмжлэг</h3>
              <ul className="space-y-2 text-white/70 text-sm">
                <li><Link href="/help" className="hover:text-white transition-colors">Тусламжийн төв</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Бидэнтэй холбогдох</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Нууцлалын бодлого</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Үйлчилгээний нөхцөл</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Мэдээллийн товхимол</h3>
              <p className="mb-4 text-sm text-white/70">Хамгийн сүүлийн зах зээлийн мэдээлэл болон онцгой жагсаалтуудыг авах.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Таны имэйл"
                  className="flex-1 rounded-lg bg-gray-800 border border-gray-700 px-4 py-2 text-white placeholder:text-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8 text-center">
            <p className="text-sm text-white/60">
              ©2024 AutoElite Автомашины Зах Зээл. Бүх эрх хуулиар хамгаалагдсан.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
