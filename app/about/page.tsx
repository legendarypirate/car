import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Shield, 
  TrendingUp, 
  Users, 
  Award, 
  Target,
  CheckCircle2,
  Globe,
  Heart
} from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl">
              AutoElite-ийн тухай
            </h1>
            <p className="mx-auto max-w-3xl text-xl text-white/90">
              Люкс болон экзотик тээврийн хэрэгслийн дэлхийн тэргүүлэгч зах зээл. 2012 оноос хойш бүх гүйлгээнд гайхамшигтай.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-4xl font-bold text-gray-900">Бидний зорилго</h2>
              <p className="mb-4 text-lg text-gray-600">
                AutoElite нь дэлхийн хамгийн онцгой тээврийн хэрэгслийг олох, худалдаж авах, худалдах үйл явцыг хувиргах зорилготой. Бид зах зээлийн мэдээлэл, баталгаатай түүх, ил тод үнэлгээг нэгтгэсэн платформ санал болгодог.
              </p>
              <p className="mb-4 text-lg text-gray-600">
                Манай технологийн шийдлүүд нь хэрэглэгчдэд бодит цагийн зах зээлийн мэдээлэл, нарийвчилсан үнэлгээ, найдвартай дилерүүдтэй холбогдох боломжийг олгодог.
              </p>
              <p className="text-lg text-gray-600">
                Бид зөвхөн машин зарах төдийгүй, таны төгс жолоодлогын туршлагыг бий болгохыг хүсдэг.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="grid grid-cols-2 gap-6">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="rounded-full bg-blue-100 p-4">
                        <Award className="h-8 w-8 text-blue-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">12+</div>
                    <div className="text-sm text-gray-600">Жилийн туршлага</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="rounded-full bg-green-100 p-4">
                        <Users className="h-8 w-8 text-green-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">50K+</div>
                    <div className="text-sm text-gray-600">Сэтгэл хангалуун хэрэглэгч</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="rounded-full bg-purple-100 p-4">
                        <TrendingUp className="h-8 w-8 text-purple-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">1M+</div>
                    <div className="text-sm text-gray-600">Жагсаалт хянаж байна</div>
                  </CardContent>
                </Card>
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="rounded-full bg-orange-100 p-4">
                        <Shield className="h-8 w-8 text-orange-600" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-gray-900">80%+</div>
                    <div className="text-sm text-gray-600">Баталгаажсан машин</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">Бидний үнэт зүйлс</h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Бидний ажил, шийдвэр, харилцааг удирдаж буй үндсэн зарчим
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Ил тод байдал</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Бид бүх мэдээлэл, үнэ, түүхийг ил тод байдлаар танилцуулдаг. Таны шийдвэр мэдээлэлтэй байх ёстой.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Найдвартай байдал</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Бидний баталгаажсан дилерүүд болон шалгалтын үйл явц нь танд найдвартай гүйлгээ баталгаажуулдаг.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Инноваци</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Бид технологийн шинэлэг шийдлүүдийг ашиглан машин худалдаж авах, худалдах үйл явцыг сайжруулж байна.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                  <Heart className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>Хэрэглэгчийн анхаарал</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Таны амжилт бол бидний амжилт. Бид таны хэрэгцээнд анхаарал тавьж, туслахыг хүсдэг.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
                  <Target className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle>Чанар</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Бид зөвхөн хамгийн сайн тээврийн хэрэгслүүдийг санал болгодог. Чанар нь бидний нэр хүнд.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-100">
                  <Globe className="h-6 w-6 text-indigo-600" />
                </div>
                <CardTitle>Дэлхийн хамтрал</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Бид дэлхийн зах зээлийг нэгтгэж, танд хаана ч байсан төгс машин олох боломжийг олгодог.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900">Бид хэрхэн ажилладаг вэ</h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Машин худалдаж авах, худалдах үйл явцыг хялбар, найдвартай болгох
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                  1
                </div>
              </div>
              <h3 className="mb-4 text-xl font-semibold text-gray-900">Хайлт хийх</h3>
              <p className="text-gray-600">
                Манай хүчирхэг хайлтын хэрэгслүүдийг ашиглан таны хүссэн тээврийн хэрэгслийг олоорой. Шүүлт, харьцуулалт, зах зээлийн мэдээлэл бүгд нэг дор.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                  2
                </div>
              </div>
              <h3 className="mb-4 text-xl font-semibold text-gray-900">Шалгах</h3>
              <p className="text-gray-600">
                Бидний баталгаажсан дилерүүд болон нарийвчилсан мэдээлэл нь танд найдвартай сонголт хийх боломжийг олгодог. Бүх тээврийн хэрэгсэл шалгагдсан байдаг.
              </p>
            </div>
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white">
                  3
                </div>
              </div>
              <h3 className="mb-4 text-xl font-semibold text-gray-900">Худалдаж авах</h3>
              <p className="text-gray-600">
                Таны сонгосон тээврийн хэрэгсэлтэй холбогдох, хэлэлцээр хийх, гүйлгээг дуусгах. Бид бүх үе шатанд танд туслана.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-4xl font-bold text-white">Бидэнтэй нэгдээрэй</h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl text-white/90">
            Таны төгс тээврийн хэрэгсэл энд байна. Өнөөдөр эхлээрэй.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/cars"
              className="rounded-lg bg-white px-8 py-3 text-lg font-semibold text-blue-600 transition-colors hover:bg-gray-100"
            >
              Машин харах
            </a>
            <a
              href="/contact"
              className="rounded-lg border-2 border-white px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-white/10"
            >
              Холбоо барих
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

