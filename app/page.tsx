import { prisma } from '@/lib/prisma'
import { CarCard } from '@/components/car-card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Search, 
  Shield, 
  TrendingUp, 
  Lock, 
  Car, 
  ArrowRight,
  Grid3x3,
  List,
  BarChart3,
  Tag,
  Clock,
  CheckCircle2,
  Facebook,
  Instagram,
  Twitter,
  Mail
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function HomePage() {
  const cars = await prisma.car.findMany({
    where: {
      status: 'ACTIVE',
    },
    include: {
      images: {
        orderBy: [{ isPrimary: 'desc' }, { order: 'asc' }],
        take: 1,
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 6,
  })

  const totalCars = await prisma.car.count({
    where: { status: 'ACTIVE' },
  })

  const certifiedCars = Math.floor(totalCars * 0.8) // Estimate certified cars

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="block">Таны төгс</span>
              <span className="block bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200 bg-clip-text text-transparent text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold">
                Жолоодлогын туршлага
              </span>
            </h1>
            <p className="mx-auto mb-12 max-w-2xl text-lg text-white/90 sm:text-xl">
              Баталгаатай түүхтэй, бодит цагийн зах зээлийн шинжилгээтэй дэлхийн хамгийн онцгой бараа бүтээгдэхүүнд хандах.
            </p>

            {/* Search Bar */}
            <div className="mx-auto max-w-5xl">
              <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-2xl sm:flex-row">
                <Select>
                  <SelectTrigger className="flex-1 border-0 bg-gray-50">
                    <SelectValue placeholder="Бүх үйлдвэр" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Бүх үйлдвэр</SelectItem>
                    <SelectItem value="porsche">Porsche</SelectItem>
                    <SelectItem value="bmw">BMW</SelectItem>
                    <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                    <SelectItem value="audi">Audi</SelectItem>
                    <SelectItem value="jaguar">Jaguar</SelectItem>
                    <SelectItem value="range-rover">Range Rover</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="flex-1 border-0 bg-gray-50">
                    <SelectValue placeholder="Аливаа загвар" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Аливаа загвар</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="flex-1 border-0 bg-gray-50">
                    <SelectValue placeholder="Үнийн хүрээ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="50-150">$50k-$150k</SelectItem>
                    <SelectItem value="150-250">$150k-$250k</SelectItem>
                    <SelectItem value="250+">$250k+</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="flex-1 border-0 bg-gray-50">
                    <SelectValue placeholder="Он" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2022-2024">2022-2024</SelectItem>
                    <SelectItem value="2020-2021">2020-2021</SelectItem>
                    <SelectItem value="2018-2019">2018-2019</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="flex-1 border-0 bg-gray-50">
                    <SelectValue placeholder="Төрөл" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="coupe-sedan">Купэ / Седан</SelectItem>
                    <SelectItem value="suv">SUV</SelectItem>
                    <SelectItem value="convertible">Кабриолет</SelectItem>
                    <SelectItem value="electric">Цахилгаан</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  <Search className="mr-2 h-5 w-5" />
                  Хайх
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-white/90">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-400" />
                  <span className="text-sm font-medium">{certifiedCars.toLocaleString()}+ БАТАЛГААЖСАН МАШИН</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-400" />
                  <span className="text-sm font-medium">БОДИТ ЦАГИЙН ЗАХ ЗЭЭЛИЙН МЭДЭЭЛЭЛ</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-blue-400" />
                  <span className="text-sm font-medium">АЮУЛГҮЙ ГҮЙЛГЭЭ</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Categories Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Тренд ангилалууд</h2>
              <p className="mt-2 text-gray-600">Энэ сарын алдартай төрлүүд</p>
            </div>
            <Link href="/cars" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
              Бүгдийг харах
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {[
              { name: 'Седан', icon: Car },
              { name: 'SUV', icon: Car },
              { name: 'Цахилгаан', icon: Car },
              { name: 'Экзотик', icon: Car, highlighted: true },
              { name: 'Кабриолет', icon: Car },
              { name: 'Пикап', icon: Car },
            ].map((category, index) => (
              <div
                key={index}
                className={`flex min-w-[140px] flex-col items-center gap-3 rounded-xl border-2 p-6 transition-all ${
                  category.highlighted
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                }`}
              >
                <div className={`rounded-lg p-3 ${category.highlighted ? 'bg-blue-500' : 'bg-gray-200'}`}>
                  <category.icon className={`h-6 w-6 ${category.highlighted ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <span className={`font-medium ${category.highlighted ? 'text-blue-700' : 'text-gray-700'}`}>
                  {category.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area with Sidebar */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {/* Left Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Market Value Card */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="rounded-t-lg">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BarChart3 className="h-5 w-5" />
                    Зах зээлийн үнэ
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="mb-4 text-sm text-gray-600">
                    Машиныхаа солилцооны эсвэл борлуулалтын үнийг шууд тооцоол.
                  </p>
                  <div className="space-y-4">
                    <Input placeholder="Улсын дугаар" className="bg-gray-50" />
                    <Input placeholder="Явсан (км)" type="number" className="bg-gray-50" />
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Үнэ шалгах
                    </Button>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <span className="text-sm text-gray-600">Зах зээлийн чиг хандлага</span>
                    <span className="text-sm font-semibold text-green-600">+2.4%</span>
                  </div>
                </CardContent>
              </Card>

              {/* Sell in 24h Card */}
              <Card className="border-0 bg-blue-600 text-white shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Clock className="h-5 w-5" />
                    24 цагт борлуулах
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="mb-4 text-sm text-white/90">
                    Бүс нутгийнхаа шилдэг дилерүүдээс баталгаатай санал авах.
                  </p>
                  <Button className="w-full bg-white text-blue-600 hover:bg-gray-100">
                    Санал авах
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Featured Listings */}
            <div className="lg:col-span-3">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">Онцлох жагсаалт</h2>
                <div className="flex items-center gap-4">
                  <div className="flex rounded-lg border border-gray-200 bg-white p-1">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Grid3x3 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                  <Select defaultValue="newest">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Шинэ ирлэгүүд</SelectItem>
                      <SelectItem value="price-low">Үнэ: Багаас их рүү</SelectItem>
                      <SelectItem value="price-high">Үнэ: Ихээс бага руу</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {cars && cars.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {cars.map((car) => (
                      <CarCard key={car.id} car={car} />
                    ))}
                  </div>
                  <div className="mt-8 text-center">
                    <Button variant="outline" size="lg" className="bg-gray-100 hover:bg-gray-200">
                      Илүү их машин ачаалах
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-gray-50 to-gray-100 py-20 shadow-inner">
                  <div className="mb-6 rounded-full bg-white p-6 shadow-lg">
                    <Car className="h-16 w-16 text-gray-400" />
                  </div>
                  <p className="mb-2 text-2xl font-bold text-gray-900">Машин олдсонгүй</p>
                  <p className="mb-8 text-gray-600">Эхний машин зарах жагсаалтаа нэмж эхлээрэй</p>
                  <Link href="/admin/cars/new">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-6 h-auto text-lg font-semibold shadow-lg hover:shadow-xl transition-all">
                      Эхний машин нэмэх
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Real-Time Market Insights Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white">Бодит цагийн зах зээлийн мэдээлэл</h2>
            <p className="mx-auto max-w-3xl text-lg text-white/90">
              Манай өмчийн мэдээллийн хөдөлгүүртэйгээр муруйгаас урьдчил. Бид өдөр бүр 1 сая гаруй дэлхийн жагсаалтыг хянаж, хамгийн нарийвчилсан үнийн чиг хандлага болон хөрөнгө оруулалтын оноог танд өгдөг.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <Card className="border-0 bg-gray-800 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <BarChart3 className="h-6 w-6 text-blue-400" />
                    <h3 className="text-xl font-semibold">Үнэ цэнийг хадгалах индекс</h3>
                  </div>
                  <p className="text-white/80">
                    Porsche 911 нь 3 жилийн хугацаанд 52% хадгалалтаар тэргүүлж байна.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 bg-gray-800 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Tag className="h-6 w-6 text-green-400" />
                    <h3 className="text-xl font-semibold">Хэлэлцээрийн маржин</h3>
                  </div>
                  <p className="text-white/80">
                    Дилерүүдийн дундаж уян хатан байдал одоогоор 4.2% байна.
                  </p>
                </CardContent>
              </Card>
            </div>
            <Card className="border-0 bg-gray-800 text-white">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Сарын үнийн чиг хандлага</CardTitle>
                  <Select defaultValue="luxury-sports">
                    <SelectTrigger className="w-[200px] bg-gray-700 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="luxury-sports">Люкс Спорт сегмент</SelectItem>
                      <SelectItem value="suv">SUV сегмент</SelectItem>
                      <SelectItem value="electric">Цахилгаан сегмент</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-end justify-between gap-2 h-64">
                  {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => (
                    <div key={month} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className={`w-full rounded-t transition-all ${
                          index === 3
                            ? 'bg-blue-500 h-48'
                            : 'bg-gray-700 h-32'
                        }`}
                      />
                      <span className="text-sm text-white/70">{month}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partner Logos Section */}
      <section className="bg-gray-100 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60">
            {['CARFAX', 'J.D. POWER', 'KBB.COM', 'MOTOR TREND', 'EXPERIAN'].map((partner) => (
              <div key={partner} className="text-2xl font-bold text-gray-600">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
            {/* AutoElite Info */}
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-500">
                  <span className="text-xl font-bold">A</span>
                </div>
                <span className="text-2xl font-bold">AUTOELITE</span>
              </div>
              <p className="mb-6 text-white/80">
                Люкс болон экзотик тээврийн хэрэгслийн дэлхийн тэргүүлэгч зах зээл. 2012 оноос хойш бүх гүйлгээнд гайхамшигтай.
              </p>
              <div className="flex gap-4">
                <Link href="#" className="text-white/70 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-white/70 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-white/70 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                </Link>
              </div>
            </div>

            {/* Explore Links */}
            <div>
              <h3 className="mb-4 font-semibold">Судлах</h3>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link href="/cars" className="hover:text-white transition-colors">
                    Онцлох бараа
                  </Link>
                </li>
                <li>
                  <Link href="/cars?type=electric" className="hover:text-white transition-colors">
                    Цахилгаан тээврийн хэрэгсэл
                  </Link>
                </li>
                <li>
                  <Link href="/cars?type=vintage" className="hover:text-white transition-colors">
                    Сонгодог цуглуулга
                  </Link>
                </li>
                <li>
                  <Link href="/cars?certified=true" className="hover:text-white transition-colors">
                    Баталгаажсан хуучин
                  </Link>
                </li>
                <li>
                  <Link href="/dealers" className="hover:text-white transition-colors">
                    Ойролцоох дилерүүд
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="mb-4 font-semibold">Компани</h3>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    AutoElite-ийн тухай
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-white transition-colors">
                    Ажлын байр
                  </Link>
                </li>
                <li>
                  <Link href="/press" className="hover:text-white transition-colors">
                    Хэвлэлийн төв
                  </Link>
                </li>
                <li>
                  <Link href="/sell" className="hover:text-white transition-colors">
                    Бидэнтэй хамт борлуулах
                  </Link>
                </li>
                <li>
                  <Link href="/trust" className="hover:text-white transition-colors">
                    Итгэл, аюулгүй байдал
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="mb-4 font-semibold">Мэдээллийн товхимол</h3>
              <p className="mb-4 text-sm text-white/70">
                Хамгийн сүүлийн зах зээлийн мэдээлэл болон онцгой жагсаалтуудыг авах.
              </p>
              <div className="flex gap-2">
                <Input
                  placeholder="Таны имэйл хаяг"
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-white/50"
                />
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 border-t border-white/10 pt-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-white/60">
                © 2024 AUTOELITE HOLDINGS INC. БҮХ ЭРХ ХУУЛИАР ХАМГААЛАГДСАН.
              </p>
              <div className="flex gap-6 text-sm">
                <Link href="/privacy" className="text-white/60 hover:text-white transition-colors">
                  НУУЦЛАЛЫН БОДЛОГО
                </Link>
                <Link href="/terms" className="text-white/60 hover:text-white transition-colors">
                  ҮЙЛЧИЛГЭЭНИЙ НӨХЦӨЛ
                </Link>
                <Link href="/cookies" className="text-white/60 hover:text-white transition-colors">
                  COOKIE ТОХИРГОО
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
